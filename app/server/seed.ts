/* Idempotent seed: topics + exercises from grammar/data/*.js, lessons + vocabulary from the
   JSON lesson log, and _preply.js evidence as corrections. Never touches attempts / progress.
   Usage: npm run db:seed */
import { and, eq, gte, notExists, sql } from "drizzle-orm";
import type { SQLiteTable } from "drizzle-orm/sqlite-core";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import vm from "node:vm";
import { APP_ROOT, openDb, type DB } from "./db/client.ts";
import { attempts, categories, corrections, exercises, lessons, topics, vocabulary } from "./db/schema.ts";
import type { CommonMistake, Rule } from "./db/schema.ts";

export interface SeedPaths {
  grammarDataDir: string;
  lessonsJson: string;
  vocabularyJson: string;
}

export const defaultPaths = (): SeedPaths => ({
  grammarDataDir: process.env.GRAMMAR_DATA_DIR ?? resolve(APP_ROOT, "../grammar/data"),
  lessonsJson: process.env.LESSONS_JSON ?? resolve(APP_ROOT, "../lessons.json"),
  vocabularyJson: process.env.VOCABULARY_JSON ?? resolve(APP_ROOT, "../vocabulary.json"),
});

function readJsonIfExists<T>(file: string): T | null {
  if (!existsSync(file)) {
    console.warn(`seed: ${file} not found, skipping`);
    return null;
  }
  return JSON.parse(readFileSync(file, "utf8")) as T;
}

// ---------------------------------------------------------------- source shapes
interface SrcExercise {
  type: "choice" | "gap" | "fix";
  q: string;
  options?: string[];
  answer?: number;
  answers?: string[];
  explain: string;
}
interface SrcTopic {
  id: string;
  title: string;
  category: string;
  level: string;
  summary: string;
  polishTrap: string;
  rules: Rule[];
  mistakes: CommonMistake[];
  exercises: SrcExercise[];
}
interface SrcManifest {
  categories: { id: string; title: string; blurb: string }[];
  topics: string[];
}
interface SrcEvidenceItem {
  kind: "correction" | "practised";
  date: string;
  lesson: string;
  note: string;
}
type SrcEvidence = Record<string, { l1?: boolean; items: SrcEvidenceItem[] }>;
interface SrcLesson {
  title: string;
  date: string;
  notes?: string;
  vocabulary?: string[];
  cardsAdded?: number;
}
interface SrcCard {
  english: string;
  polish?: string;
  example?: string;
  grammar?: string;
  dateAdded: string;
  topic?: string;
}

/** Evaluate a prototype data file in a sandbox (same approach as grammar/scripts/validate.js). */
function runDataFile(file: string): Record<string, unknown> {
  const ctx: Record<string, unknown> = {
    GRAMMAR: {
      topics: [] as SrcTopic[],
      add(this: { topics: SrcTopic[] }, t: SrcTopic) {
        this.topics.push(t);
      },
    },
  };
  ctx.window = ctx;
  vm.runInNewContext(readFileSync(file, "utf8"), ctx, { filename: file });
  return ctx;
}

export function loadGrammarSource(dir: string) {
  const manifest = runDataFile(resolve(dir, "_manifest.js")).GRAMMAR_MANIFEST as SrcManifest;
  const evidence = (runDataFile(resolve(dir, "_preply.js")).GRAMMAR_EVIDENCE ?? {}) as SrcEvidence;
  const loaded = new Map<string, SrcTopic>();
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".js") && !f.startsWith("_"))) {
    const ctx = runDataFile(resolve(dir, f));
    for (const t of (ctx.GRAMMAR as { topics: SrcTopic[] }).topics) loaded.set(t.id, t);
  }
  // JSON round-trip strips vm-context prototypes so values serialise cleanly.
  const plain = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
  const ordered = manifest.topics.map((id) => loaded.get(id)).filter((t): t is SrcTopic => !!t);
  return { manifest: plain(manifest), evidence: plain(evidence), topics: plain(ordered) };
}

const lessonKey = (date: string, title: string) => `${date}|${title.trim().toLowerCase()}`;

export interface SeedReport {
  categories: number;
  topics: number;
  exercises: number;
  lessons: number;
  lessonsCreatedFromEvidence: number;
  corrections: number;
  vocabulary: number;
  vocabularyLinked: number;
}

export function seed(db: DB, paths: SeedPaths = defaultPaths()): SeedReport {
  const src = loadGrammarSource(paths.grammarDataDir);
  // The lesson log and vocabulary are personal and kept out of git, so a fresh clone may not have them.
  const lessonLog = readJsonIfExists<{ lessons: SrcLesson[] }>(paths.lessonsJson) ?? { lessons: [] };
  const cards = readJsonIfExists<{ cards: SrcCard[] }>(paths.vocabularyJson)?.cards ?? [];
  let lessonsCreatedFromEvidence = 0;
  let vocabularyLinked = 0;

  db.transaction((tx) => {
    // ---- categories
    src.manifest.categories.forEach((c, i) => {
      tx.insert(categories)
        .values({ id: c.id, title: c.title, blurb: c.blurb, position: i + 1 })
        .onConflictDoUpdate({ target: categories.id, set: { title: c.title, blurb: c.blurb, position: i + 1 } })
        .run();
    });

    // ---- topics + exercises (upsert by id; exercise ids are `${topic}:${position}`)
    src.topics.forEach((t, i) => {
      const row = {
        id: t.id,
        categoryId: t.category,
        title: t.title,
        level: t.level,
        summary: t.summary,
        polishTrap: t.polishTrap,
        l1: !!src.evidence[t.id]?.l1,
        position: i + 1,
        rules: t.rules,
        mistakes: t.mistakes,
      };
      const { id: _id, ...update } = row;
      tx.insert(topics).values(row).onConflictDoUpdate({ target: topics.id, set: update }).run();

      t.exercises.forEach((e, pos) => {
        const ex = {
          id: `${t.id}:${pos}`,
          topicId: t.id,
          position: pos,
          type: e.type,
          q: e.q,
          options: e.type === "choice" ? (e.options ?? []) : null,
          answer: e.type === "choice" ? (e.answer ?? 0) : null,
          answers: e.type === "choice" ? null : (e.answers ?? []),
          explain: e.explain,
        };
        const { id: _eid, ...exUpdate } = ex;
        tx.insert(exercises).values(ex).onConflictDoUpdate({ target: exercises.id, set: exUpdate }).run();
      });
      // Exercises removed from the source: drop them unless they already have attempts.
      tx.delete(exercises)
        .where(
          and(
            eq(exercises.topicId, t.id),
            gte(exercises.position, t.exercises.length),
            notExists(tx.select({ one: sql`1` }).from(attempts).where(eq(attempts.exerciseId, exercises.id))),
          ),
        )
        .run();
    });

    // ---- lessons from lessons.json (external_id makes re-runs idempotent)
    const byKey = new Map<string, number>();
    for (const l of tx.select({ id: lessons.id, date: lessons.date, title: lessons.title }).from(lessons).all()) {
      byKey.set(lessonKey(l.date, l.title), l.id);
    }
    for (const l of lessonLog.lessons) {
      const externalId = `lessons.json:${l.date}:${l.title}`;
      const r = tx
        .insert(lessons)
        .values({ date: l.date, title: l.title, notes: l.notes ?? "", source: "lessons.json", externalId })
        .onConflictDoUpdate({ target: lessons.externalId, set: { date: l.date, title: l.title, notes: l.notes ?? "" } })
        .returning({ id: lessons.id })
        .get();
      byKey.set(lessonKey(l.date, l.title), r.id);
    }

    // ---- Preply evidence → corrections, linked to lessons by date + title (create when missing)
    for (const [topicId, ev] of Object.entries(src.evidence)) {
      if (!src.topics.some((t) => t.id === topicId)) continue;
      ev.items.forEach((item) => {
        let lessonId = byKey.get(lessonKey(item.date, item.lesson));
        if (lessonId === undefined) {
          const created = tx
            .insert(lessons)
            .values({
              date: item.date,
              title: item.lesson,
              source: "preply",
              externalId: `preply-evidence:${item.date}:${item.lesson}`,
            })
            .onConflictDoUpdate({ target: lessons.externalId, set: { title: item.lesson } })
            .returning({ id: lessons.id })
            .get();
          lessonId = created.id;
          byKey.set(lessonKey(item.date, item.lesson), lessonId);
          lessonsCreatedFromEvidence++;
        }
        const externalId = `preply-evidence:${topicId}:${item.date}:${item.lesson}:${item.note}`;
        tx.insert(corrections)
          .values({ lessonId, topicId, note: item.note, kind: item.kind, externalId })
          .onConflictDoUpdate({ target: corrections.externalId, set: { lessonId, topicId, note: item.note, kind: item.kind } })
          .run();
      });
    }

    // ---- vocabulary: link to the lesson that lists the word on that date, else the only lesson that day
    const lessonsByDate = new Map<string, { id: number; words: Set<string> }[]>();
    for (const l of lessonLog.lessons) {
      const id = byKey.get(lessonKey(l.date, l.title));
      if (id === undefined) continue;
      const list = lessonsByDate.get(l.date) ?? [];
      list.push({ id, words: new Set((l.vocabulary ?? []).map((w) => w.trim().toLowerCase())) });
      lessonsByDate.set(l.date, list);
    }
    for (const c of cards) {
      const sameDay = lessonsByDate.get(c.dateAdded) ?? [];
      const match = sameDay.find((l) => l.words.has(c.english.trim().toLowerCase())) ?? (sameDay.length === 1 ? sameDay[0] : undefined);
      if (match) vocabularyLinked++;
      const row = {
        english: c.english,
        polish: c.polish ?? "",
        example: c.example ?? "",
        grammar: c.grammar ?? "",
        topic: c.topic ?? "",
        dateAdded: c.dateAdded,
        lessonId: match?.id ?? null,
      };
      tx.insert(vocabulary)
        .values(row)
        .onConflictDoUpdate({
          target: [vocabulary.english, vocabulary.dateAdded],
          set: { polish: row.polish, example: row.example, grammar: row.grammar, topic: row.topic, lessonId: row.lessonId },
        })
        .run();
    }
  });

  return {
    categories: countRows(db, categories),
    topics: countRows(db, topics),
    exercises: countRows(db, exercises),
    lessons: countRows(db, lessons),
    lessonsCreatedFromEvidence,
    corrections: countRows(db, corrections),
    vocabulary: countRows(db, vocabulary),
    vocabularyLinked,
  };
}

export function countRows(db: DB, table: SQLiteTable): number {
  return db.select({ n: sql<number>`count(*)` }).from(table).get()?.n ?? 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const db = openDb();
  const report = seed(db);
  console.log("✓ seed complete", report);
  db.$client.close();
}
