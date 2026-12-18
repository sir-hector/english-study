import type { EvidenceKind, SessionMode, TopicProgress, TopicStatus } from "./logic.ts";

export interface Category {
  id: string;
  title: string;
  blurb: string;
  position: number;
}

export interface TopicSummary {
  id: string;
  title: string;
  categoryId: string;
  level: string;
  summary: string;
  l1: boolean;
  position: number;
  exerciseCount: number;
  progress: TopicProgress | null;
  status: TopicStatus;
  due: boolean;
  priority: number;
  correctionCount: number;
  practisedCount: number;
  firstNote: string | null;
  searchText: string; // lower-cased title + summary + rules for client-side search
}

export interface Overview {
  now: number;
  categories: Category[];
  topics: TopicSummary[];
  stats: { mastered: number; learning: number; new: number; due: number; openMistakes: number; unassigned: number };
}

export interface Exercise {
  id: string;
  topicId: string;
  position: number;
  type: "choice" | "gap" | "fix";
  q: string;
  options: string[] | null;
  answer: number | null;
  answers: string[] | null;
  explain: string;
}

export interface EvidenceItem {
  id: number;
  kind: EvidenceKind;
  wrong: string | null;
  right: string | null;
  note: string;
  lessonId: number;
  lessonDate: string;
  lessonTitle: string;
}

export interface TopicDetail {
  id: string;
  title: string;
  categoryId: string;
  categoryTitle: string;
  level: string;
  summary: string;
  polishTrap: string;
  l1: boolean;
  position: number;
  rules: { heading: string; body: string; examples: { en: string; note?: string }[] }[];
  mistakes: { wrong: string; right: string; why: string }[];
  exercises: Exercise[];
  evidence: EvidenceItem[];
  progress: TopicProgress | null;
  status: TopicStatus;
  due: boolean;
  prev: { id: string; title: string } | null;
  next: { id: string; title: string } | null;
}

export interface PracticeItem extends Exercise {
  topicTitle: string;
}

export interface PracticeSet {
  mode: SessionMode;
  title: string;
  topicId: string | null;
  back: string;
  items: PracticeItem[];
}

export interface AttemptInput {
  exerciseId: string;
  correct: boolean;
  given: string;
  mode: SessionMode;
}

export interface SessionInput {
  mode: SessionMode;
  topicId: string | null;
  results: { exerciseId: string; correct: boolean }[];
}

export interface SessionOutcome {
  scheduled: { topicId: string; progress: TopicProgress }[];
}

export interface MistakeEntry {
  exercise: PracticeItem;
  count: number;
  streak: number;
  lastGiven: string;
  lastAt: number;
}

export interface CorrectionRow {
  id: number;
  lessonId: number;
  topicId: string | null;
  topicTitle: string | null;
  wrong: string | null;
  right: string | null;
  note: string;
  kind: EvidenceKind;
}

export interface VocabRow {
  id: number;
  english: string;
  polish: string;
  example: string;
  grammar: string;
  topic: string;
  dateAdded: string;
}

export interface LessonRow {
  id: number;
  date: string;
  title: string;
  tutor: string | null;
  notes: string;
  source: "lessons.json" | "preply" | "manual";
  corrections: CorrectionRow[];
  vocabulary: VocabRow[];
}

export interface NewLessonInput {
  date: string;
  title: string;
  tutor?: string | null;
  notes?: string;
  corrections: { wrong: string; right: string; note?: string; topic_id?: string | null }[];
}

export interface Insights {
  correctionsByTopic: {
    topicId: string;
    title: string;
    corrections: number;
    practised: number;
    lessons: number;
    examples: { wrong: string | null; right: string | null; note: string; date: string }[];
  }[];
  unassignedCorrections: number;
  accuracyByTopic: {
    topicId: string;
    title: string;
    attempts: number;
    accuracy: number;
    weeks: { week: string; attempts: number; accuracy: number }[];
  }[];
  weakest: { topicId: string; title: string; attempts: number; accuracy: number; openMistakes: number; corrections: number }[];
  activity: { week: string; attempts: number; correct: number; lessons: number; corrections: number }[];
  weeks: string[];
}

export interface ProgressPage {
  sessions: number;
  questions: number;
  correct: number;
  daysPractised: number;
  topics: { id: string; title: string; status: TopicStatus; due: boolean; progress: TopicProgress | null }[];
}
