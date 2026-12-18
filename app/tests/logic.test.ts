import { describe, expect, it } from "vitest";
import {
  DAY,
  INTERVALS,
  displayAnswer,
  isDue,
  isTextAnswerCorrect,
  norm,
  priorityScore,
  scheduleTopic,
  topicStatus,
  topicsToSchedule,
  updateMistake,
  weekStart,
} from "../shared/logic.ts";

describe("norm", () => {
  it("folds curly quotes, dashes and case", () => {
    expect(norm("I’m “Fine” – Thanks")).toBe(norm("i'm \"fine\" - thanks"));
  });
  it("treats commas as spaces and collapses whitespace", () => {
    expect(norm("However ,  it   works")).toBe("however it works");
  });
  it("strips trailing punctuation and leading quotes", () => {
    expect(norm('"It depends on the data."  ')).toBe("it depends on the data");
    expect(norm("Really?!")).toBe("really");
  });
  it("handles null / undefined", () => {
    expect(norm(null)).toBe("");
    expect(norm(undefined)).toBe("");
  });
  it("accepts any listed answer", () => {
    expect(isTextAnswerCorrect(["has been", "'s been"], "’s been")).toBe(true);
    expect(isTextAnswerCorrect(["has been"], "have been")).toBe(false);
    expect(isTextAnswerCorrect(["", "-"], "")).toBe(true);
  });
  it("displayAnswer skips empty and dash placeholders", () => {
    expect(displayAnswer(["", "-", "the"])).toBe("the");
    expect(displayAnswer(["", "—"])).toBe("(nothing, leave it empty)");
  });
});

describe("Leitner scheduling", () => {
  const now = Date.UTC(2026, 11, 18);
  it("first pass at ≥80% goes to box 1 → due in 1 day", () => {
    const p = scheduleTopic(null, 8, 10, now);
    expect(p).toMatchObject({ box: 1, attempts: 1, best: 0.8, last: 0.8, lastDate: now });
    expect(p.due).toBe(now + DAY);
  });
  it("climbs one box per mastered session, capped at box 6 (60 days)", () => {
    let p = scheduleTopic(null, 10, 10, now);
    for (let i = 0; i < 10; i++) p = scheduleTopic(p, 10, 10, now);
    expect(p.box).toBe(INTERVALS.length);
    expect(p.due).toBe(now + 60 * DAY);
  });
  it("a score below 80% drops back to box 1 but keeps best", () => {
    let p = scheduleTopic(null, 10, 10, now);
    p = scheduleTopic(p, 10, 10, now);
    p = scheduleTopic(p, 10, 10, now);
    expect(p.box).toBe(3);
    expect(topicStatus(p)).toBe("mastered");
    p = scheduleTopic(p, 7, 10, now);
    expect(p.box).toBe(1);
    expect(p.best).toBe(1);
    expect(p.due).toBe(now + DAY);
    expect(topicStatus(p)).toBe("learning");
  });
  it("status and due", () => {
    expect(topicStatus(null)).toBe("new");
    const p = scheduleTopic(null, 5, 10, now);
    expect(isDue(p, now)).toBe(false);
    expect(isDue(p, now + DAY)).toBe(true);
  });
  it("mixed/review sessions only schedule topics with ≥2 answers (or due, in review)", () => {
    const results = [
      { topicId: "a", correct: true },
      { topicId: "a", correct: false },
      { topicId: "b", correct: true },
      { topicId: "c", correct: true },
    ];
    expect(topicsToSchedule("mixed", results, new Set(["b"])).map((t) => t.topicId)).toEqual(["a"]);
    expect(topicsToSchedule("review", results, new Set(["b"])).map((t) => t.topicId)).toEqual(["a", "b"]);
    expect(topicsToSchedule("topic", results, new Set()).length).toBe(3);
    expect(topicsToSchedule("mixed", results, new Set())[0]).toEqual({ topicId: "a", correct: 1, total: 2 });
  });
});

describe("mistake log", () => {
  it("a mistake leaves after two correct answers in a row", () => {
    let m = updateMistake(null, false, "x", 1);
    expect(m).toEqual({ count: 1, streak: 0, lastGiven: "x", lastAt: 1 });
    m = updateMistake(m, true, "ok", 2);
    expect(m?.streak).toBe(1);
    m = updateMistake(m, false, "y", 3);
    expect(m).toEqual({ count: 2, streak: 0, lastGiven: "y", lastAt: 3 });
    m = updateMistake(m, true, "ok", 4);
    m = updateMistake(m, true, "ok", 5);
    expect(m).toBeNull();
  });
  it("a correct answer with no open mistake changes nothing", () => {
    expect(updateMistake(null, true, "ok", 1)).toBeNull();
  });
});

describe("priority score", () => {
  it("correction = 3, practised = 1, Polish trap = 2", () => {
    expect(priorityScore([], false)).toBe(0);
    expect(priorityScore(["correction", "correction", "practised"], false)).toBe(7);
    expect(priorityScore(["practised"], true)).toBe(3);
  });
});

describe("weekStart", () => {
  it("returns the Monday of the week", () => {
    expect(weekStart(Date.UTC(2026, 11, 18))).toBe("2026-12-14"); // Friday → Monday
    expect(weekStart(Date.UTC(2026, 11, 14))).toBe("2026-12-14");
    expect(weekStart(Date.UTC(2026, 11, 20))).toBe("2026-12-14"); // Sunday
  });
});
