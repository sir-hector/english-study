/* Pure study logic shared by the server and the client.
   Ported from the static prototype (grammar/app.js) so behaviour stays identical. */

export const INTERVALS = [1, 3, 7, 14, 30, 60] as const; // days, by Leitner box 1..6
export const MASTERY = 0.8;
export const DAY = 86_400_000;
export const MISTAKE_CLEAR_STREAK = 2;

/** Answer normalisation: curly quotes, dashes, case, commas, whitespace, trailing punctuation. */
export function norm(s: string | null | undefined): string {
  return String(s ?? "")
    .replace(/[‘’ʼ`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .toLowerCase()
    .replace(/\s*,\s*/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^["\s]+|["\s.!?,;:]+$/g, "")
    .trim();
}

export function isTextAnswerCorrect(answers: readonly string[], given: string): boolean {
  const g = norm(given);
  return answers.some((a) => norm(a) === g);
}

/** The answer to show as "correct" for gap/fix questions (skips empty / dash placeholders). */
export function displayAnswer(answers: readonly string[]): string {
  return answers.filter((a) => a.trim() && a !== "-" && a !== "—")[0] ?? "(nothing, leave it empty)";
}

export interface TopicProgress {
  box: number; // 0 = never scheduled, 1..6
  best: number; // 0..1
  last: number; // 0..1
  due: number; // epoch ms
  attempts: number; // number of scheduled sessions
  lastDate: number | null; // epoch ms
}

export const emptyProgress = (): TopicProgress => ({ box: 0, best: 0, last: 0, due: 0, attempts: 0, lastDate: null });

/** Leitner update after a session on one topic (prototype `recordTopicSession`). */
export function scheduleTopic(prev: TopicProgress | null, correct: number, total: number, now: number): TopicProgress {
  const p = prev ? { ...prev } : emptyProgress();
  const score = total ? correct / total : 0;
  p.attempts += 1;
  p.last = score;
  p.best = Math.max(p.best, score);
  p.box = score >= MASTERY ? Math.min(p.box + 1, INTERVALS.length) : 1;
  p.lastDate = now;
  p.due = now + (INTERVALS[p.box - 1] ?? INTERVALS[0]) * DAY;
  return p;
}

export type TopicStatus = "new" | "learning" | "mastered";

export function topicStatus(p: TopicProgress | null | undefined): TopicStatus {
  if (!p || !p.attempts) return "new";
  if (p.box >= 3 && p.last >= MASTERY) return "mastered";
  return "learning";
}

export function isDue(p: TopicProgress | null | undefined, now: number): boolean {
  return !!(p && p.attempts && p.due <= now);
}

export type SessionMode = "topic" | "review" | "mixed" | "mistakes";

export interface SessionResult {
  topicId: string;
  correct: boolean;
}

/** Which topics move on the schedule after a session, and with what score (prototype `finishSession`).
    Topic sessions always count. In mixed and review sessions, a topic only moves when you answered
    at least 2 of its questions (or, in review, when it was due). */
export function topicsToSchedule(
  mode: SessionMode,
  results: readonly SessionResult[],
  dueTopicIds: ReadonlySet<string>,
): { topicId: string; correct: number; total: number }[] {
  const by = new Map<string, { c: number; n: number }>();
  for (const r of results) {
    const b = by.get(r.topicId) ?? { c: 0, n: 0 };
    b.n += 1;
    if (r.correct) b.c += 1;
    by.set(r.topicId, b);
  }
  const out: { topicId: string; correct: number; total: number }[] = [];
  for (const [topicId, b] of by) {
    if (mode === "topic" || b.n >= 2 || (mode === "review" && dueTopicIds.has(topicId))) {
      out.push({ topicId, correct: b.c, total: b.n });
    }
  }
  return out;
}

export interface MistakeState {
  count: number;
  streak: number;
  lastGiven: string;
  lastAt: number;
}

/** Mistake log update (prototype `recordAnswer`). Returns null when the mistake leaves the log. */
export function updateMistake(prev: MistakeState | null, ok: boolean, given: string, now: number): MistakeState | null {
  if (ok) {
    if (!prev) return null;
    const streak = prev.streak + 1;
    return streak >= MISTAKE_CLEAR_STREAK ? null : { ...prev, streak };
  }
  return { count: (prev?.count ?? 0) + 1, streak: 0, lastGiven: given, lastAt: now };
}

export type EvidenceKind = "correction" | "practised";

export const PRIORITY_WEIGHTS = { correction: 3, practised: 1, l1: 2 } as const;

/** "Start here" priority: correction = 3, practised = 1, Polish-speaker trap = 2. */
export function priorityScore(kinds: readonly EvidenceKind[], l1: boolean): number {
  let s = l1 ? PRIORITY_WEIGHTS.l1 : 0;
  for (const k of kinds) s += PRIORITY_WEIGHTS[k];
  return s;
}

export function shuffle<T>(a: readonly T[], rand: () => number = Math.random): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const t = b[i]!;
    b[i] = b[j]!;
    b[j] = t;
  }
  return b;
}

/** Monday-based ISO week start (YYYY-MM-DD) for weekly aggregation. */
export function weekStart(ts: number): string {
  const d = new Date(ts);
  d.setUTCHours(0, 0, 0, 0);
  const dow = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - dow);
  return d.toISOString().slice(0, 10);
}
