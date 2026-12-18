import type {
  AttemptInput,
  CorrectionRow,
  Insights,
  LessonRow,
  MistakeEntry,
  NewLessonInput,
  Overview,
  PracticeSet,
  ProgressPage,
  SessionInput,
  SessionOutcome,
  TopicDetail,
} from "../shared/api-types.ts";
import type { SessionMode } from "../shared/logic.ts";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: init?.body ? { "Content-Type": "application/json", ...init.headers } : init?.headers,
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

const post = <T>(path: string, body: unknown, method = "POST") => request<T>(path, { method, body: JSON.stringify(body) });

export const api = {
  overview: () => request<Overview>("/overview"),
  topic: (id: string) => request<TopicDetail>(`/topics/${encodeURIComponent(id)}`),
  practice: (mode: SessionMode, topic?: string) =>
    request<PracticeSet>(`/practice?mode=${mode}${topic ? `&topic=${encodeURIComponent(topic)}` : ""}`),
  attempt: (a: AttemptInput) => post<{ ok: true }>("/attempts", a),
  finishSession: (s: SessionInput) => post<SessionOutcome>("/sessions", s),
  mistakes: () => request<MistakeEntry[]>("/mistakes"),
  lessons: () => request<LessonRow[]>("/lessons"),
  lesson: (id: number) => request<LessonRow>(`/lessons/${id}`),
  createLesson: (l: NewLessonInput) => post<LessonRow>("/lessons", l),
  assignCorrection: (id: number, topicId: string | null) => post<CorrectionRow>(`/corrections/${id}`, { topicId }, "PATCH"),
  insights: () => request<Insights>("/insights"),
  progress: () => request<ProgressPage>("/progress"),
  reset: () => post<{ ok: true }>("/reset", {}),
  importPrototypeProgress: (data: unknown) =>
    post<{ topicsImported: number; mistakesImported: number; sessionsImported: number }>("/import/prototype-progress", data),
};
