import { asc, desc, eq, inArray, sql } from "drizzle-orm";
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import type {
  AttemptInput,
  CorrectionRow,
  EvidenceItem,
  Exercise,
  Insights,
  LessonRow,
  MistakeEntry,
  NewLessonInput,
  Overview,
  PracticeItem,
  PracticeSet,
  ProgressPage,
  SessionInput,
  SessionOutcome,
  TopicDetail,
  TopicSummary,
  VocabRow,
} from "../shared/api-types.ts";
import {
  isDue,
  priorityScore,
  scheduleTopic,
  shuffle,
  topicStatus,
  topicsToSchedule,
  updateMistake,
  weekStart,
  type SessionMode,
  type TopicProgress,
} from "../shared/logic.ts";
import type { DB } from "./db/client.ts";
import {
  attempts,
  categories,
  corrections,
  exercises,
  lessons,
  openMistakes,
  sessions,
  topicProgress,
  topics,
  vocabulary,
} from "./db/schema.ts";
import { addCorrections, importPreply, knownTopicIds, validateImport } from "./import-preply.ts";

const MODES: SessionMode[] = ["topic", "review", "mixed", "mistakes"];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function bad(message: string): never {
  throw new HTTPException(400, { message });
}

export function createApp(db: DB, clock: () => number = Date.now) {
  // ------------------------------------------------------------ queries
  const progressMap = (): Map<string, TopicProgress> =>
    new Map(db.select().from(topicProgress).all().map((p) => [p.topicId, { ...p, lastDate: p.lastDate ?? null }]));

  const toExercise = (e: typeof exercises.$inferSelect): Exercise => ({
    id: e.id,
    topicId: e.topicId,
    position: e.position,
    type: e.type,
    q: e.q,
    options: e.options ?? null,
    answer: e.answer ?? null,
    answers: e.answers ?? null,
    explain: e.explain,
  });

  function topicOrder() {
    return db.select({ id: topics.id, title: topics.title }).from(topics).orderBy(asc(topics.position)).all();
  }

  function overview(): Overview {
    const now = clock();
    const prog = progressMap();
    const counts = new Map(
      db
        .select({ topicId: exercises.topicId, n: sql<number>`count(*)` })
        .from(exercises)
        .groupBy(exercises.topicId)
        .all()
        .map((r) => [r.topicId, r.n]),
    );
    const ev = db
      .select({ topicId: corrections.topicId, kind: corrections.kind, note: corrections.note, wrong: corrections.wrong, right: corrections.right, date: lessons.date })
      .from(corrections)
      .innerJoin(lessons, eq(corrections.lessonId, lessons.id))
      .orderBy(desc(lessons.date), asc(corrections.id))
      .all();
    const evByTopic = new Map<string, typeof ev>();
    for (const e of ev) {
      if (!e.topicId) continue;
      const list = evByTopic.get(e.topicId) ?? [];
      list.push(e);
      evByTopic.set(e.topicId, list);
    }
    const rows = db.select().from(topics).orderBy(asc(topics.position)).all();
    const list: TopicSummary[] = rows.map((t) => {
      const p = prog.get(t.id) ?? null;
      const items = evByTopic.get(t.id) ?? [];
      const corr = items.filter((i) => i.kind === "correction");
      const first = corr[0] ?? items[0];
      return {
        id: t.id,
        title: t.title,
        categoryId: t.categoryId,
        level: t.level,
        summary: t.summary,
        l1: t.l1,
        position: t.position,
        exerciseCount: counts.get(t.id) ?? 0,
        progress: p,
        status: topicStatus(p),
        due: isDue(p, now),
        priority: priorityScore(
          items.map((i) => i.kind),
          t.l1,
        ),
        correctionCount: corr.length,
        practisedCount: items.length - corr.length,
        firstNote: first ? first.note || (first.wrong && first.right ? `“${first.right}”, not “${first.wrong}”.` : null) : null,
        searchText: [t.title, t.summary, ...t.rules.map((r) => `${r.heading} ${r.body}`)].join(" ").toLowerCase(),
      };
    });
    const openCount = db.select({ n: sql<number>`count(*)` }).from(openMistakes).get()?.n ?? 0;
    const unassigned = db.select({ n: sql<number>`count(*)` }).from(corrections).where(sql`${corrections.topicId} is null`).get()?.n ?? 0;
    return {
      now,
      categories: db.select().from(categories).orderBy(asc(categories.position)).all(),
      topics: list,
      stats: {
        mastered: list.filter((t) => t.status === "mastered").length,
        learning: list.filter((t) => t.status === "learning").length,
        new: list.filter((t) => t.status === "new").length,
        due: list.filter((t) => t.due).length,
        openMistakes: openCount,
        unassigned,
      },
    };
  }

  function evidenceFor(topicId: string): EvidenceItem[] {
    return db
      .select({
        id: corrections.id,
        kind: corrections.kind,
        wrong: corrections.wrong,
        right: corrections.right,
        note: corrections.note,
        lessonId: lessons.id,
        lessonDate: lessons.date,
        lessonTitle: lessons.title,
      })
      .from(corrections)
      .innerJoin(lessons, eq(corrections.lessonId, lessons.id))
      .where(eq(corrections.topicId, topicId))
      .orderBy(sql`case ${corrections.kind} when 'correction' then 0 else 1 end`, desc(lessons.date))
      .all();
  }

  function topicDetail(id: string): TopicDetail | null {
    const t = db.select().from(topics).where(eq(topics.id, id)).get();
    if (!t) return null;
    const cat = db.select().from(categories).where(eq(categories.id, t.categoryId)).get();
    const order = topicOrder();
    const i = order.findIndex((o) => o.id === id);
    const p = progressMap().get(id) ?? null;
    return {
      id: t.id,
      title: t.title,
      categoryId: t.categoryId,
      categoryTitle: cat?.title ?? t.categoryId,
      level: t.level,
      summary: t.summary,
      polishTrap: t.polishTrap,
      l1: t.l1,
      position: t.position,
      rules: t.rules,
      mistakes: t.mistakes,
      exercises: db.select().from(exercises).where(eq(exercises.topicId, id)).orderBy(asc(exercises.position)).all().map(toExercise),
      evidence: evidenceFor(id),
      progress: p,
      status: topicStatus(p),
      due: isDue(p, clock()),
      prev: order[i - 1] ?? null,
      next: order[i + 1] ?? null,
    };
  }

  function practiceItems(ids: string[]): PracticeItem[] {
    if (!ids.length) return [];
    const rows = db
      .select({ e: exercises, topicTitle: topics.title })
      .from(exercises)
      .innerJoin(topics, eq(exercises.topicId, topics.id))
      .where(inArray(exercises.id, ids))
      .all();
    const byId = new Map(rows.map((r) => [r.e.id, { ...toExercise(r.e), topicTitle: r.topicTitle }]));
    return ids.map((id) => byId.get(id)).filter((x): x is PracticeItem => !!x);
  }

  function mistakeList() {
    return db.select().from(openMistakes).orderBy(desc(openMistakes.count), desc(openMistakes.lastAt)).all();
  }

  /** Same selection rules as the prototype's `startSession`. */
  function practiceSet(mode: SessionMode, topicId: string | null): PracticeSet {
    const now = clock();
    const prog = progressMap();
    const order = topicOrder();
    const exByTopic = new Map<string, string[]>();
    for (const e of db.select({ id: exercises.id, topicId: exercises.topicId }).from(exercises).orderBy(asc(exercises.position)).all()) {
      const l = exByTopic.get(e.topicId) ?? [];
      l.push(e.id);
      exByTopic.set(e.topicId, l);
    }
    let ids: string[] = [];
    let title: string;
    let back = "/";
    if (mode === "topic") {
      const t = order.find((o) => o.id === topicId);
      if (!t) throw new HTTPException(404, { message: "Unknown topic" });
      ids = shuffle(exByTopic.get(t.id) ?? []);
      title = t.title;
      back = `/topics/${t.id}`;
    } else if (mode === "mistakes") {
      ids = shuffle(mistakeList().slice(0, 20).map((m) => m.exerciseId));
      title = "Your mistakes";
      back = "/mistakes";
    } else if (mode === "review") {
      const seen = new Set<string>();
      for (const m of mistakeList().slice(0, 6)) {
        ids.push(m.exerciseId);
        seen.add(m.exerciseId);
      }
      for (const t of order) {
        if (!isDue(prog.get(t.id), now)) continue;
        shuffle(exByTopic.get(t.id) ?? [])
          .filter((id) => !seen.has(id))
          .slice(0, 3)
          .forEach((id) => ids.push(id));
      }
      ids = shuffle(ids).slice(0, 15);
      title = "Spaced review";
    } else {
      let pool = order.filter((t) => topicStatus(prog.get(t.id)) !== "new");
      if (pool.length < 3) pool = order;
      for (const t of pool) ids.push(...(exByTopic.get(t.id) ?? []));
      ids = shuffle(ids).slice(0, 12);
      title = "Mixed practice";
    }
    return { mode, title, topicId: mode === "topic" ? topicId : null, back, items: practiceItems(ids) };
  }

  function recordAttempt(input: AttemptInput) {
    const now = clock();
    const ex = db.select({ id: exercises.id }).from(exercises).where(eq(exercises.id, input.exerciseId)).get();
    if (!ex) throw new HTTPException(404, { message: "Unknown exercise" });
    db.transaction((tx) => {
      tx.insert(attempts).values({ exerciseId: ex.id, correct: input.correct, given: input.given, answeredAt: now, mode: input.mode }).run();
      const prev = tx.select().from(openMistakes).where(eq(openMistakes.exerciseId, ex.id)).get();
      const next = updateMistake(prev ?? null, input.correct, input.given, now);
      if (!next) {
        if (prev) tx.delete(openMistakes).where(eq(openMistakes.exerciseId, ex.id)).run();
      } else {
        tx.insert(openMistakes)
          .values({ exerciseId: ex.id, ...next })
          .onConflictDoUpdate({ target: openMistakes.exerciseId, set: next })
          .run();
      }
    });
  }

  function finishSession(input: SessionInput): SessionOutcome {
    const now = clock();
    const prog = progressMap();
    const exTopic = new Map(
      db
        .select({ id: exercises.id, topicId: exercises.topicId })
        .from(exercises)
        .where(inArray(exercises.id, input.results.map((r) => r.exerciseId).concat("")))
        .all()
        .map((r) => [r.id, r.topicId]),
    );
    const results = input.results.flatMap((r) => {
      const topicId = exTopic.get(r.exerciseId);
      return topicId ? [{ topicId, correct: r.correct }] : [];
    });
    if (!results.length) bad("Session has no valid results");
    const dueIds = new Set([...prog].filter(([, p]) => isDue(p, now)).map(([id]) => id));
    const plan = topicsToSchedule(input.mode, results, dueIds);
    const scheduled: SessionOutcome["scheduled"] = [];
    db.transaction((tx) => {
      for (const s of plan) {
        const p = scheduleTopic(prog.get(s.topicId) ?? null, s.correct, s.total, now);
        tx.insert(topicProgress)
          .values({ topicId: s.topicId, ...p })
          .onConflictDoUpdate({ target: topicProgress.topicId, set: p })
          .run();
        scheduled.push({ topicId: s.topicId, progress: p });
      }
      tx.insert(sessions)
        .values({
          mode: input.mode,
          topicId: input.mode === "topic" ? input.topicId : null,
          correct: results.filter((r) => r.correct).length,
          total: results.length,
          finishedAt: now,
        })
        .run();
    });
    return { scheduled };
  }

  function mistakes(): MistakeEntry[] {
    const list = mistakeList();
    const items = new Map(practiceItems(list.map((m) => m.exerciseId)).map((i) => [i.id, i]));
    return list.flatMap((m) => {
      const exercise = items.get(m.exerciseId);
      return exercise ? [{ exercise, count: m.count, streak: m.streak, lastGiven: m.lastGiven, lastAt: m.lastAt }] : [];
    });
  }

  function correctionRows(lessonIds?: number[]): CorrectionRow[] {
    const q = db
      .select({
        id: corrections.id,
        lessonId: corrections.lessonId,
        topicId: corrections.topicId,
        topicTitle: topics.title,
        wrong: corrections.wrong,
        right: corrections.right,
        note: corrections.note,
        kind: corrections.kind,
      })
      .from(corrections)
      .leftJoin(topics, eq(corrections.topicId, topics.id));
    return (lessonIds ? q.where(inArray(corrections.lessonId, lessonIds)) : q).orderBy(asc(corrections.id)).all();
  }

  function lessonRows(id?: number): LessonRow[] {
    const base = db.select().from(lessons);
    const ls = (id !== undefined ? base.where(eq(lessons.id, id)) : base).orderBy(desc(lessons.date), desc(lessons.id)).all();
    const ids = ls.map((l) => l.id);
    const corr = correctionRows(ids.length ? ids : [-1]);
    const vocab = db
      .select()
      .from(vocabulary)
      .where(inArray(vocabulary.lessonId, ids.length ? ids : [-1]))
      .orderBy(asc(vocabulary.id))
      .all();
    return ls.map((l) => ({
      id: l.id,
      date: l.date,
      title: l.title,
      tutor: l.tutor,
      notes: l.notes,
      source: l.source,
      corrections: corr.filter((c) => c.lessonId === l.id),
      vocabulary: vocab
        .filter((v) => v.lessonId === l.id)
        .map(
          (v): VocabRow => ({
            id: v.id,
            english: v.english,
            polish: v.polish,
            example: v.example,
            grammar: v.grammar,
            topic: v.topic,
            dateAdded: v.dateAdded,
          }),
        ),
    }));
  }

  function insights(): Insights {
    const now = clock();
    const order = topicOrder();
    const title = new Map(order.map((t) => [t.id, t.title]));
    const ev = db
      .select({ topicId: corrections.topicId, kind: corrections.kind, wrong: corrections.wrong, right: corrections.right, note: corrections.note, lessonId: corrections.lessonId, date: lessons.date })
      .from(corrections)
      .innerJoin(lessons, eq(corrections.lessonId, lessons.id))
      .orderBy(desc(lessons.date))
      .all();
    const byTopic = new Map<string, Insights["correctionsByTopic"][number] & { lessonSet: Set<number> }>();
    let unassignedCorrections = 0;
    for (const e of ev) {
      if (!e.topicId) {
        unassignedCorrections++;
        continue;
      }
      const row = byTopic.get(e.topicId) ?? {
        topicId: e.topicId,
        title: title.get(e.topicId) ?? e.topicId,
        corrections: 0,
        practised: 0,
        lessons: 0,
        examples: [],
        lessonSet: new Set<number>(),
      };
      if (e.kind === "correction") {
        row.corrections++;
        if (row.examples.length < 3) row.examples.push({ wrong: e.wrong, right: e.right, note: e.note, date: e.date });
      } else row.practised++;
      row.lessonSet.add(e.lessonId);
      row.lessons = row.lessonSet.size;
      byTopic.set(e.topicId, row);
    }
    const correctionsByTopic = [...byTopic.values()]
      .map(({ lessonSet: _s, ...r }) => r)
      .sort((a, b) => b.corrections - a.corrections || b.practised - a.practised);

    // Weeks axis: last 12 ISO weeks.
    const weeks: string[] = [];
    for (let i = 11; i >= 0; i--) weeks.push(weekStart(now - i * 7 * 86_400_000));

    const att = db
      .select({ topicId: exercises.topicId, correct: attempts.correct, at: attempts.answeredAt })
      .from(attempts)
      .innerJoin(exercises, eq(attempts.exerciseId, exercises.id))
      .all();
    const acc = new Map<string, { n: number; c: number; weeks: Map<string, { n: number; c: number }> }>();
    for (const a of att) {
      const r = acc.get(a.topicId) ?? { n: 0, c: 0, weeks: new Map() };
      r.n++;
      if (a.correct) r.c++;
      const w = weekStart(a.at);
      const wk = r.weeks.get(w) ?? { n: 0, c: 0 };
      wk.n++;
      if (a.correct) wk.c++;
      r.weeks.set(w, wk);
      acc.set(a.topicId, r);
    }
    const accuracyByTopic = [...acc]
      .map(([topicId, r]) => ({
        topicId,
        title: title.get(topicId) ?? topicId,
        attempts: r.n,
        accuracy: r.c / r.n,
        weeks: weeks.map((w) => {
          const x = r.weeks.get(w);
          return { week: w, attempts: x?.n ?? 0, accuracy: x ? x.c / x.n : 0 };
        }),
      }))
      .sort((a, b) => (order.findIndex((o) => o.id === a.topicId) - order.findIndex((o) => o.id === b.topicId)));

    const openByTopic = new Map<string, number>();
    for (const m of db.select({ topicId: exercises.topicId }).from(openMistakes).innerJoin(exercises, eq(openMistakes.exerciseId, exercises.id)).all()) {
      openByTopic.set(m.topicId, (openByTopic.get(m.topicId) ?? 0) + 1);
    }
    const weakest = accuracyByTopic
      .filter((a) => a.attempts >= 5)
      .map((a) => ({
        topicId: a.topicId,
        title: a.title,
        attempts: a.attempts,
        accuracy: a.accuracy,
        openMistakes: openByTopic.get(a.topicId) ?? 0,
        corrections: byTopic.get(a.topicId)?.corrections ?? 0,
      }))
      .sort((a, b) => a.accuracy - b.accuracy || b.openMistakes - a.openMistakes)
      .slice(0, 8);

    // Activity spans from the first lesson / attempt (at least 12, at most 52 weeks).
    const lessonDates = db.select({ date: lessons.date }).from(lessons).all().map((l) => Date.parse(l.date));
    const earliest = Math.min(now, ...lessonDates, ...att.map((a) => a.at));
    const span = Math.min(52, Math.max(12, Math.ceil((now - earliest) / (7 * 86_400_000)) + 1));
    const activityWeeks: string[] = [];
    for (let i = span - 1; i >= 0; i--) activityWeeks.push(weekStart(now - i * 7 * 86_400_000));
    const activity = activityWeeks.map((w) => ({ week: w, attempts: 0, correct: 0, lessons: 0, corrections: 0 }));
    const aIdx = new Map(activityWeeks.map((w, i) => [w, i]));
    for (const a of att) {
      const i = aIdx.get(weekStart(a.at));
      if (i === undefined) continue;
      activity[i]!.attempts++;
      if (a.correct) activity[i]!.correct++;
    }
    for (const d of lessonDates) {
      const i = aIdx.get(weekStart(d));
      if (i !== undefined) activity[i]!.lessons++;
    }
    for (const e of ev) {
      const i = aIdx.get(weekStart(Date.parse(e.date)));
      if (i !== undefined && e.kind === "correction") activity[i]!.corrections++;
    }
    return { correctionsByTopic, unassignedCorrections, accuracyByTopic, weakest, activity, weeks };
  }

  function progressPage(): ProgressPage {
    const now = clock();
    const prog = progressMap();
    const hist = db.select().from(sessions).all();
    const days = new Set(hist.map((h) => new Date(h.finishedAt).toDateString()));
    return {
      sessions: hist.length,
      questions: hist.reduce((s, h) => s + h.total, 0),
      correct: hist.reduce((s, h) => s + h.correct, 0),
      daysPractised: days.size,
      topics: topicOrder().map((t) => {
        const p = prog.get(t.id) ?? null;
        return { id: t.id, title: t.title, status: topicStatus(p), due: isDue(p, now), progress: p };
      }),
    };
  }

  /** Import a progress export from the static prototype (localStorage JSON). */
  function importPrototypeProgress(data: unknown) {
    const d = data as {
      topics?: Record<string, Partial<TopicProgress>>;
      mistakes?: Record<string, { id: string; idx: number; count: number; streak?: number; lastDate?: number; given?: string }>;
      history?: { date: number; mode: SessionMode; topic: string | null; correct: number; total: number }[];
    };
    if (!d || typeof d !== "object" || !d.topics || !d.mistakes) bad("Not a prototype progress file (needs topics + mistakes)");
    const known = new Set(topicOrder().map((t) => t.id));
    const exIds = new Set(db.select({ id: exercises.id }).from(exercises).all().map((e) => e.id));
    let topicsImported = 0;
    let mistakesImported = 0;
    let sessionsImported = 0;
    db.transaction((tx) => {
      for (const [id, p] of Object.entries(d.topics ?? {})) {
        if (!known.has(id)) continue;
        const row = {
          box: Number(p.box ?? 0),
          best: Number(p.best ?? 0),
          last: Number(p.last ?? 0),
          due: Number(p.due ?? 0),
          attempts: Number(p.attempts ?? 0),
          lastDate: p.lastDate ? Number(p.lastDate) : null,
        };
        tx.insert(topicProgress).values({ topicId: id, ...row }).onConflictDoUpdate({ target: topicProgress.topicId, set: row }).run();
        topicsImported++;
      }
      for (const m of Object.values(d.mistakes ?? {})) {
        const exerciseId = `${m.id}:${m.idx}`;
        if (!exIds.has(exerciseId)) continue;
        const row = { count: m.count, streak: m.streak ?? 0, lastGiven: m.given ?? "", lastAt: m.lastDate ?? clock() };
        tx.insert(openMistakes).values({ exerciseId, ...row }).onConflictDoUpdate({ target: openMistakes.exerciseId, set: row }).run();
        mistakesImported++;
      }
      for (const h of d.history ?? []) {
        if (!MODES.includes(h.mode)) continue;
        tx.insert(sessions)
          .values({ mode: h.mode, topicId: h.topic && known.has(h.topic) ? h.topic : null, correct: h.correct, total: h.total, finishedAt: h.date })
          .run();
        sessionsImported++;
      }
    });
    return { topicsImported, mistakesImported, sessionsImported };
  }

  // ------------------------------------------------------------ routes
  const app = new Hono().basePath("/api");

  app.onError((err, c) => {
    if (err instanceof HTTPException) return c.json({ error: err.message }, err.status);
    console.error(err);
    return c.json({ error: "Internal server error" }, 500);
  });

  app.get("/health", (c) => c.json({ ok: true }));
  app.get("/overview", (c) => c.json(overview()));
  app.get("/topics/:id", (c) => {
    const t = topicDetail(c.req.param("id"));
    if (!t) throw new HTTPException(404, { message: "Unknown topic" });
    return c.json(t);
  });

  app.get("/practice", (c) => {
    const mode = c.req.query("mode") as SessionMode | undefined;
    if (!mode || !MODES.includes(mode)) bad("mode must be topic | review | mixed | mistakes");
    return c.json(practiceSet(mode, c.req.query("topic") ?? null));
  });

  app.post("/attempts", async (c) => {
    const b = await c.req.json<Partial<AttemptInput>>();
    if (typeof b.exerciseId !== "string" || typeof b.correct !== "boolean") bad("exerciseId and correct are required");
    recordAttempt({ exerciseId: b.exerciseId, correct: b.correct, given: String(b.given ?? ""), mode: b.mode && MODES.includes(b.mode) ? b.mode : "topic" });
    return c.json({ ok: true }, 201);
  });

  app.post("/sessions", async (c) => {
    const b = await c.req.json<Partial<SessionInput>>();
    if (!b.mode || !MODES.includes(b.mode) || !Array.isArray(b.results)) bad("mode and results are required");
    return c.json(finishSession({ mode: b.mode, topicId: b.topicId ?? null, results: b.results }), 201);
  });

  app.get("/mistakes", (c) => c.json(mistakes()));

  app.get("/lessons", (c) => c.json(lessonRows()));
  app.get("/lessons/:id", (c) => {
    const id = Number(c.req.param("id"));
    const [l] = Number.isInteger(id) ? lessonRows(id) : [];
    if (!l) throw new HTTPException(404, { message: "Unknown lesson" });
    return c.json(l);
  });
  app.post("/lessons", async (c) => {
    const b = await c.req.json<Partial<NewLessonInput>>();
    if (typeof b.date !== "string" || !DATE_RE.test(b.date)) bad("date must be YYYY-MM-DD");
    if (typeof b.title !== "string" || !b.title.trim()) bad("title is required");
    const rows = (Array.isArray(b.corrections) ? b.corrections : []).filter((r) => r && (r.wrong?.trim() || r.right?.trim()));
    // A manual lesson always creates a new row (the importer upserts by external_id / date + title).
    const report = { correctionsInserted: 0, correctionsSkipped: 0, unassigned: 0, unknownTopics: [] as string[] };
    const id = db.transaction((tx) => {
      const lessonId = tx
        .insert(lessons)
        .values({ date: b.date!, title: b.title!.trim(), tutor: b.tutor?.trim() || null, notes: b.notes ?? "", source: "manual" })
        .returning({ id: lessons.id })
        .get().id;
      addCorrections(
        tx,
        lessonId,
        rows.map((r) => ({ wrong: r.wrong ?? "", right: r.right ?? "", note: r.note ?? "", topic_id: r.topic_id ?? null })),
        knownTopicIds(db),
        report,
      );
      return lessonId;
    });
    return c.json(lessonRows(id)[0], 201);
  });

  app.post("/import/preply", async (c) => {
    const data = validateImport(await c.req.json());
    return c.json(importPreply(db, data));
  });

  app.patch("/corrections/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const b = await c.req.json<{ topicId?: string | null }>();
    const topicId = b.topicId || null;
    if (topicId && !db.select({ id: topics.id }).from(topics).where(eq(topics.id, topicId)).get()) bad("Unknown topic");
    const r = db.update(corrections).set({ topicId }).where(eq(corrections.id, id)).returning({ id: corrections.id }).get();
    if (!r) throw new HTTPException(404, { message: "Unknown correction" });
    return c.json(correctionRows().find((x) => x.id === id));
  });

  app.get("/insights", (c) => c.json(insights()));
  app.get("/progress", (c) => c.json(progressPage()));

  app.get("/export", (c) => {
    const payload = {
      exportedAt: new Date(clock()).toISOString(),
      progress: db.select().from(topicProgress).all(),
      openMistakes: db.select().from(openMistakes).all(),
      sessions: db.select().from(sessions).all(),
      attempts: db.select().from(attempts).all(),
    };
    c.header("Content-Disposition", `attachment; filename="grammar-progress-${payload.exportedAt.slice(0, 10)}.json"`);
    return c.json(payload);
  });

  app.post("/import/prototype-progress", async (c) => c.json(importPrototypeProgress(await c.req.json())));

  app.post("/reset", (c) => {
    db.transaction((tx) => {
      tx.delete(attempts).run();
      tx.delete(openMistakes).run();
      tx.delete(topicProgress).run();
      tx.delete(sessions).run();
    });
    return c.json({ ok: true });
  });

  return app;
}
