import { sql } from "drizzle-orm";
import { index, integer, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export interface RuleExample {
  en: string;
  note?: string;
}
export interface Rule {
  heading: string;
  body: string; // trusted HTML from the curated topic files
  examples: RuleExample[];
}
export interface CommonMistake {
  wrong: string;
  right: string;
  why: string;
}

export const categories = sqliteTable("categories", {
  id: text().primaryKey(),
  title: text().notNull(),
  blurb: text().notNull().default(""),
  position: integer().notNull(),
});

export const topics = sqliteTable(
  "topics",
  {
    id: text().primaryKey(),
    categoryId: text("category_id")
      .notNull()
      .references(() => categories.id),
    title: text().notNull(),
    level: text().notNull(),
    summary: text().notNull(),
    polishTrap: text("polish_trap").notNull(),
    l1: integer({ mode: "boolean" }).notNull().default(false),
    position: integer().notNull(), // curriculum order (1-based)
    rules: text({ mode: "json" }).$type<Rule[]>().notNull(),
    mistakes: text({ mode: "json" }).$type<CommonMistake[]>().notNull(),
  },
  (t) => [index("topics_category_idx").on(t.categoryId)],
);

export const exercises = sqliteTable(
  "exercises",
  {
    id: text().primaryKey(), // `${topicId}:${position}` — stable across re-seeds
    topicId: text("topic_id")
      .notNull()
      .references(() => topics.id, { onDelete: "cascade" }),
    position: integer().notNull(),
    type: text({ enum: ["choice", "gap", "fix"] }).notNull(),
    q: text().notNull(),
    options: text({ mode: "json" }).$type<string[]>(),
    answer: integer(), // choice: index into options
    answers: text({ mode: "json" }).$type<string[]>(), // gap / fix: accepted answers
    explain: text().notNull(),
  },
  (t) => [uniqueIndex("exercises_topic_pos_idx").on(t.topicId, t.position)],
);

export const lessons = sqliteTable(
  "lessons",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    date: text().notNull(), // YYYY-MM-DD
    title: text().notNull(),
    tutor: text(),
    notes: text().notNull().default(""),
    source: text({ enum: ["lessons.json", "preply", "manual"] }).notNull(),
    externalId: text("external_id").unique(),
    createdAt: integer("created_at").notNull().default(sql`(unixepoch() * 1000)`),
  },
  (t) => [index("lessons_date_idx").on(t.date)],
);

export const corrections = sqliteTable(
  "corrections",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    lessonId: integer("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    topicId: text("topic_id").references(() => topics.id, { onDelete: "set null" }),
    wrong: text(),
    right: text(),
    note: text().notNull().default(""),
    kind: text({ enum: ["correction", "practised"] }).notNull().default("correction"),
    externalId: text("external_id").unique(), // idempotency key for seeded / imported rows
  },
  (t) => [index("corrections_topic_idx").on(t.topicId), index("corrections_lesson_idx").on(t.lessonId)],
);

export const vocabulary = sqliteTable(
  "vocabulary",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    english: text().notNull(),
    polish: text().notNull().default(""),
    example: text().notNull().default(""),
    grammar: text().notNull().default(""),
    topic: text().notNull().default(""),
    dateAdded: text("date_added").notNull(),
    lessonId: integer("lesson_id").references(() => lessons.id, { onDelete: "set null" }),
  },
  (t) => [uniqueIndex("vocabulary_word_date_idx").on(t.english, t.dateAdded), index("vocabulary_lesson_idx").on(t.lessonId)],
);

export const sessions = sqliteTable("sessions", {
  id: integer().primaryKey({ autoIncrement: true }),
  mode: text({ enum: ["topic", "review", "mixed", "mistakes"] }).notNull(),
  topicId: text("topic_id").references(() => topics.id, { onDelete: "set null" }),
  correct: integer().notNull(),
  total: integer().notNull(),
  finishedAt: integer("finished_at").notNull(),
});

export const attempts = sqliteTable(
  "attempts",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    exerciseId: text("exercise_id")
      .notNull()
      .references(() => exercises.id, { onDelete: "cascade" }),
    correct: integer({ mode: "boolean" }).notNull(),
    given: text().notNull().default(""),
    answeredAt: integer("answered_at").notNull(),
    mode: text(),
  },
  (t) => [index("attempts_exercise_idx").on(t.exerciseId), index("attempts_time_idx").on(t.answeredAt)],
);

export const topicProgress = sqliteTable("topic_progress", {
  topicId: text("topic_id")
    .primaryKey()
    .references(() => topics.id, { onDelete: "cascade" }),
  box: integer().notNull().default(0),
  best: real().notNull().default(0),
  last: real().notNull().default(0),
  due: integer().notNull().default(0),
  attempts: integer().notNull().default(0),
  lastDate: integer("last_date"),
});

/** Open mistakes: a row leaves after 2 correct answers in a row (same rule as the prototype). */
export const openMistakes = sqliteTable("open_mistakes", {
  exerciseId: text("exercise_id")
    .primaryKey()
    .references(() => exercises.id, { onDelete: "cascade" }),
  count: integer().notNull(),
  streak: integer().notNull().default(0),
  lastGiven: text("last_given").notNull().default(""),
  lastAt: integer("last_at").notNull(),
});
