/* Import Preply lessons + corrections from a JSON file.
   Usage: npm run import:preply -- <file.json>
   Format: { lessons: [{ external_id?, date, title, tutor?, notes, corrections: [{ wrong, right, note, topic_id? }] }] } */
import { and, eq, sql } from "drizzle-orm";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { openDb, type DB } from "./db/client.ts";
import { corrections, lessons, topics } from "./db/schema.ts";

export interface PreplyCorrectionInput {
  wrong: string;
  right: string;
  note?: string;
  topic_id?: string | null;
  kind?: "correction" | "practised";
}
export interface PreplyLessonInput {
  external_id?: string | null;
  date: string;
  title: string;
  tutor?: string | null;
  notes?: string;
  corrections?: PreplyCorrectionInput[];
}
export interface PreplyImport {
  lessons: PreplyLessonInput[];
}

export interface ImportReport {
  lessonsCreated: number;
  lessonsUpdated: number;
  correctionsInserted: number;
  correctionsSkipped: number;
  unassigned: number;
  unknownTopics: string[];
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

type Tx = Parameters<Parameters<DB["transaction"]>[0]>[0];

/** Insert corrections for one lesson, skipping duplicates (same lesson + wrong + right). */
export function addCorrections(
  tx: Tx | DB,
  lessonId: number,
  rows: PreplyCorrectionInput[],
  known: Set<string>,
  report: Pick<ImportReport, "correctionsInserted" | "correctionsSkipped" | "unassigned" | "unknownTopics">,
): void {
  for (const c of rows) {
    let topicId = c.topic_id?.trim() || null;
    if (topicId && !known.has(topicId)) {
      report.unknownTopics.push(topicId);
      topicId = null;
    }
    const wrong = c.wrong.trim();
    const right = c.right.trim();
    const dup = tx
      .select({ id: corrections.id })
      .from(corrections)
      .where(and(eq(corrections.lessonId, lessonId), eq(corrections.wrong, wrong), eq(corrections.right, right)))
      .get();
    if (dup) {
      // Re-import may assign a topic that was missing before; never un-assign.
      if (topicId) tx.update(corrections).set({ topicId }).where(eq(corrections.id, dup.id)).run();
      report.correctionsSkipped++;
      continue;
    }
    tx.insert(corrections)
      .values({ lessonId, topicId, wrong, right, note: c.note ?? "", kind: c.kind ?? "correction" })
      .run();
    report.correctionsInserted++;
    if (!topicId) report.unassigned++;
  }
}

export const knownTopicIds = (db: DB) => new Set(db.select({ id: topics.id }).from(topics).all().map((t) => t.id));

export function validateImport(data: unknown): PreplyImport {
  if (!data || typeof data !== "object" || !Array.isArray((data as PreplyImport).lessons)) {
    throw new Error('Expected an object with a "lessons" array');
  }
  (data as PreplyImport).lessons.forEach((l, i) => {
    if (!l || typeof l.title !== "string" || !l.title.trim()) throw new Error(`lessons[${i}]: missing title`);
    if (typeof l.date !== "string" || !DATE_RE.test(l.date)) throw new Error(`lessons[${i}]: date must be YYYY-MM-DD`);
    (l.corrections ?? []).forEach((c, j) => {
      if (!c || typeof c.wrong !== "string" || typeof c.right !== "string") {
        throw new Error(`lessons[${i}].corrections[${j}]: wrong and right must be strings`);
      }
    });
  });
  return data as PreplyImport;
}

/** Upsert lessons (by external_id, else date + title) and insert their corrections without duplicates. */
export function importPreply(db: DB, input: PreplyImport, source: "preply" | "manual" = "preply"): ImportReport {
  const known = knownTopicIds(db);
  const report: ImportReport = {
    lessonsCreated: 0,
    lessonsUpdated: 0,
    correctionsInserted: 0,
    correctionsSkipped: 0,
    unassigned: 0,
    unknownTopics: [],
  };

  db.transaction((tx) => {
    for (const l of input.lessons) {
      const externalId = l.external_id?.trim() || null;
      const existing = externalId
        ? tx.select({ id: lessons.id }).from(lessons).where(eq(lessons.externalId, externalId)).get()
        : tx
            .select({ id: lessons.id })
            .from(lessons)
            .where(and(eq(lessons.date, l.date), sql`lower(trim(${lessons.title})) = ${l.title.trim().toLowerCase()}`))
            .get();

      let lessonId: number;
      if (existing) {
        lessonId = existing.id;
        tx.update(lessons)
          .set({
            date: l.date,
            title: l.title.trim(),
            ...(l.tutor !== undefined ? { tutor: l.tutor } : {}),
            ...(l.notes !== undefined ? { notes: l.notes } : {}),
            ...(externalId ? { externalId } : {}),
          })
          .where(eq(lessons.id, lessonId))
          .run();
        report.lessonsUpdated++;
      } else {
        lessonId = tx
          .insert(lessons)
          .values({ date: l.date, title: l.title.trim(), tutor: l.tutor ?? null, notes: l.notes ?? "", source, externalId })
          .returning({ id: lessons.id })
          .get().id;
        report.lessonsCreated++;
      }

      addCorrections(tx, lessonId, l.corrections ?? [], known, report);
    }
  });
  return report;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const file = process.argv[2];
  if (!file) {
    console.error("Usage: npm run import:preply -- <file.json>");
    process.exit(1);
  }
  const data = validateImport(JSON.parse(readFileSync(resolve(process.env.INIT_CWD ?? process.cwd(), file), "utf8")));
  const db = openDb();
  const report = importPreply(db, data);
  console.log("✓ import complete", report);
  if (report.unknownTopics.length) console.warn("! unknown topic ids stored as unassigned:", report.unknownTopics.join(", "));
  db.$client.close();
}
