import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it } from "vitest";
import type { Overview, PracticeSet, SessionOutcome } from "../shared/api-types.ts";
import { createApp } from "../server/api.ts";
import { openDb, type DB } from "../server/db/client.ts";
import { attempts, corrections, lessons, openMistakes, topicProgress } from "../server/db/schema.ts";
import { importPreply } from "../server/import-preply.ts";
import { fileURLToPath } from "node:url";
import { countRows, defaultPaths, seed, type SeedPaths } from "../server/seed.ts";

// Fixtures stand in for the personal lessons.json / vocabulary.json, which are not in git.
const fixture = (f: string) => fileURLToPath(new URL(`./fixtures/${f}`, import.meta.url));
const paths: SeedPaths = { ...defaultPaths(), lessonsJson: fixture("lessons.json"), vocabularyJson: fixture("vocabulary.json") };

let db: DB;
beforeEach(() => {
  db = openDb(":memory:");
});

describe("seed", () => {
  it("imports the prototype content", () => {
    const r = seed(db, paths);
    expect(r.categories).toBe(6);
    expect(r.topics).toBe(36);
    expect(r.exercises).toBeGreaterThan(36 * 10 - 1);
    expect(r.lessons).toBeGreaterThanOrEqual(3);
    expect(r.vocabulary).toBe(3);
    expect(r.corrections).toBeGreaterThan(0);
  });

  it("is idempotent and keeps attempts / progress", () => {
    const first = seed(db, paths);
    db.insert(attempts).values({ exerciseId: "articles:0", correct: false, given: "x", answeredAt: 1 }).run();
    db.insert(topicProgress).values({ topicId: "articles", box: 2, best: 0.9, last: 0.9, due: 5, attempts: 2 }).run();
    db.insert(openMistakes).values({ exerciseId: "articles:0", count: 1, streak: 0, lastGiven: "x", lastAt: 1 }).run();
    const second = seed(db, paths);
    expect({ ...second, lessonsCreatedFromEvidence: 0 }).toEqual({ ...first, lessonsCreatedFromEvidence: 0 });
    expect(second.lessonsCreatedFromEvidence).toBe(0);
    expect(countRows(db, attempts)).toBe(1);
    expect(countRows(db, openMistakes)).toBe(1);
    expect(db.select().from(topicProgress).get()?.box).toBe(2);
  });

  it("links evidence to existing lessons by date + title and stores the l1 flag", () => {
    seed(db, paths);
    const row = db
      .select({ title: lessons.title, source: lessons.source })
      .from(corrections)
      .innerJoin(lessons, eq(corrections.lessonId, lessons.id))
      .where(eq(corrections.topicId, "stative-verbs"))
      .get();
    expect(row).toEqual({ title: "Data vs Intuition in UX Design", source: "lessons.json" });
  });
});

describe("seed without personal files", () => {
  it("still loads topics when lessons.json and vocabulary.json are missing", () => {
    const r = seed(db, { ...paths, lessonsJson: "/nonexistent/lessons.json", vocabularyJson: "/nonexistent/vocabulary.json" });
    expect(r.topics).toBe(36);
    expect(r.vocabulary).toBe(0);
  });
});

describe("import:preply", () => {
  it("upserts lessons and skips duplicate corrections", () => {
    seed(db, paths);
    const payload = {
      lessons: [
        {
          external_id: "preply-123",
          date: "2026-12-10",
          title: "Negotiation",
          tutor: "Anna",
          notes: "n",
          corrections: [
            { wrong: "I am agree", right: "I agree", note: "", topic_id: "stative-verbs" },
            { wrong: "informations", right: "information", note: "" },
            { wrong: "x", right: "y", topic_id: "no-such-topic" },
          ],
        },
      ],
    };
    const a = importPreply(db, payload);
    expect(a).toMatchObject({ lessonsCreated: 1, correctionsInserted: 3, unassigned: 2, unknownTopics: ["no-such-topic"] });
    const b = importPreply(db, { lessons: [{ ...payload.lessons[0]!, title: "Negotiation (edited)" }] });
    expect(b).toMatchObject({ lessonsCreated: 0, lessonsUpdated: 1, correctionsInserted: 0, correctionsSkipped: 3 });
    expect(db.select().from(lessons).where(eq(lessons.externalId, "preply-123")).get()?.title).toBe("Negotiation (edited)");
  });
});

describe("API", () => {
  it("runs a topic session end to end", async () => {
    seed(db, paths);
    const now = Date.UTC(2026, 11, 18);
    const app = createApp(db, () => now);
    const set = (await (await app.request("/api/practice?mode=topic&topic=articles")).json()) as PracticeSet;
    expect(set.items.length).toBeGreaterThanOrEqual(10);
    for (const [i, item] of set.items.entries()) {
      const res = await app.request("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exerciseId: item.id, correct: i > 0, given: "g", mode: "topic" }),
      });
      expect(res.status).toBe(201);
    }
    const out = (await (
      await app.request("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "topic", topicId: "articles", results: set.items.map((it, i) => ({ exerciseId: it.id, correct: i > 0 })) }),
      })
    ).json()) as SessionOutcome;
    expect(out.scheduled[0]?.progress.box).toBe(1);
    const ov = (await (await app.request("/api/overview")).json()) as Overview;
    expect(ov.stats.openMistakes).toBe(1);
    expect(ov.stats.learning).toBe(1);
    const review = (await (await app.request("/api/practice?mode=review")).json()) as PracticeSet;
    expect(review.items.map((i) => i.id)).toContain(set.items[0]!.id);
  });
});
