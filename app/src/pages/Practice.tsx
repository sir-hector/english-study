import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import type { PracticeItem, PracticeSet, SessionOutcome } from "../../shared/api-types.ts";
import { INTERVALS, MASTERY, displayAnswer, isTextAnswerCorrect, norm, shuffle, type SessionMode } from "../../shared/logic.ts";
import { api } from "../api.ts";
import { ErrorBox, Loading } from "../components/bits.tsx";
import { useAppData } from "../data.tsx";
import { relDue } from "../format.ts";
import { useLoad, useTitle } from "../hooks.ts";

const TYPE_LABEL = { choice: "Choose the correct option", gap: "Fill the gap", fix: "Correct the sentence" } as const;

interface Result {
  item: PracticeItem;
  ok: boolean;
  given: string;
  correct: string;
}

export function Practice({ mode }: { mode: SessionMode }) {
  const { id } = useParams();
  const [round, setRound] = useState(0);
  const { data, error } = useLoad(() => api.practice(mode, id), [mode, id, round]);
  useTitle(data?.title ?? "Practice");

  if (error) return <ErrorBox error={error} />;
  if (!data) return <Loading what="Building your session…" />;
  if (!data.items.length) return <EmptySession set={data} />;
  // key forces a fresh session state for every new set (route change or "Try again").
  return <Session key={`${mode}:${id ?? ""}:${round}`} set={data} onAgain={() => setRound((r) => r + 1)} />;
}

function EmptySession({ set }: { set: PracticeSet }) {
  return (
    <>
      <div className="breadcrumb">
        <Link to={set.back}>← Back</Link>
      </div>
      <h1>{set.title}</h1>
      <p className="subtitle">
        {set.mode === "review" ? "Nothing is due. Come back later or practise a new topic." : "No open mistakes. Nice work."}
      </p>
      <div className="btn-row">
        <Link className="btn" to="/practice/mixed">
          Mixed practice
        </Link>
        <Link className="btn btn-ghost" to="/topics">
          All topics
        </Link>
      </div>
    </>
  );
}

function Session({ set, onAgain }: { set: PracticeSet; onAgain: () => void }) {
  const { refresh } = useAppData();
  const [pos, setPos] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [checked, setChecked] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [value, setValue] = useState(() => (set.items[0]?.type === "fix" ? set.items[0].q : ""));
  const [notice, setNotice] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<SessionOutcome | "pending" | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const item = set.items[pos];
  const opts = useMemo(
    () => (item?.type === "choice" ? shuffle((item.options ?? []).map((text, i) => ({ text, i }))) : []),
    [item],
  );

  useEffect(() => {
    const el = inputRef.current;
    if (!el || checked) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [item, checked]);

  const record = useCallback(
    (ok: boolean, given: string, correct: string) => {
      if (!item) return;
      setChecked(true);
      setResults((r) => [...r, { item, ok, given, correct }]);
      api.attempt({ exerciseId: item.id, correct: ok, given, mode: set.mode }).catch((e: unknown) => {
        setSaveError(e instanceof Error ? e.message : String(e));
      });
    },
    [item, set.mode],
  );

  const answerChoice = useCallback(
    (n: number) => {
      if (!item || checked) return;
      const o = opts[n];
      if (!o) return;
      setPicked(n);
      record(o.i === item.answer, o.text, item.options?.[item.answer ?? 0] ?? "");
    },
    [item, checked, opts, record],
  );

  const answerText = useCallback(() => {
    if (!item || checked) return;
    const answers = item.answers ?? [];
    if (!value.trim() && !answers.includes("")) {
      inputRef.current?.focus();
      return;
    }
    if (item.type === "fix" && norm(value) === norm(item.q)) {
      setNotice("That's the original sentence. Change the part that's wrong, then check.");
      return;
    }
    setNotice(null);
    record(isTextAnswerCorrect(answers, value), value, displayAnswer(answers));
  }, [item, checked, value, record]);

  const finish = useCallback(
    (all: Result[]) => {
      setOutcome("pending");
      api
        .finishSession({
          mode: set.mode,
          topicId: set.topicId,
          results: all.map((r) => ({ exerciseId: r.item.id, correct: r.ok })),
        })
        .then((o) => setOutcome(o))
        .catch((e: unknown) => {
          setSaveError(e instanceof Error ? e.message : String(e));
          setOutcome({ scheduled: [] });
        })
        .finally(() => void refresh());
    },
    [set.mode, set.topicId, refresh],
  );

  const next = useCallback(() => {
    const upcoming = set.items[pos + 1];
    if (!upcoming) return finish(results);
    setChecked(false);
    setPicked(null);
    setNotice(null);
    setValue(upcoming.type === "fix" ? upcoming.q : "");
    setPos(pos + 1);
  }, [pos, set.items, finish, results]);

  useEffect(() => {
    if (outcome) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (checked) next();
        else if (item?.type !== "choice") answerText();
        return;
      }
      if (item?.type === "choice" && !checked && /^[1-4]$/.test(e.key) && Number(e.key) <= opts.length) {
        answerChoice(Number(e.key) - 1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [outcome, checked, item, opts.length, next, answerText, answerChoice]);

  if (outcome) return <Results set={set} results={results} outcome={outcome} saveError={saveError} onAgain={onAgain} />;
  if (!item) return null;

  const last = results[results.length - 1];
  const result = checked ? last : undefined;
  const others =
    result && !result.ok && item.type !== "choice" && (item.answers?.length ?? 0) > 1
      ? (item.answers ?? []).filter((a) => a.trim() && a !== result.correct && a !== "-" && a !== "—").slice(0, 3)
      : [];
  const qParts = item.q.split(/_{3,}/);

  return (
    <>
      <div className="breadcrumb">
        <Link to={set.back}>← Quit session</Link>
      </div>
      <div className="session-head">
        <h1 style={{ fontSize: "1.5rem" }}>{set.title}</h1>
        <span className="mono muted">
          {pos + 1} / {set.items.length}
        </span>
      </div>
      <div className="qbar">
        <span style={{ width: `${(pos / set.items.length) * 100}%` }} />
      </div>
      <div className="qcard">
        {set.mode !== "topic" && <div className="qtopic">{item.topicTitle}</div>}
        <div className="qtype">{TYPE_LABEL[item.type]}</div>
        <div className="qtext">
          {qParts.map((part, i) => (
            <span key={i}>
              {part}
              {i < qParts.length - 1 && <span className="gap-mark">&nbsp;</span>}
            </span>
          ))}
        </div>

        {item.type === "choice" ? (
          <div className="options">
            {opts.map((o, n) => {
              const cls = checked ? (o.i === item.answer ? "correct" : n === picked ? "wrong" : "") : "";
              return (
                <button key={o.i} className={`opt ${cls}`} disabled={checked} onClick={() => answerChoice(n)}>
                  <span className="key">{n + 1}</span>
                  <span>{o.text}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <input
            ref={inputRef}
            className={`answer-input ${result ? (result.ok ? "correct" : "wrong") : ""}`}
            aria-label="Your answer"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            readOnly={checked}
            placeholder={item.type === "fix" ? "Type the whole corrected sentence" : "Type the missing word(s)"}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        )}

        {notice && (
          <div className="feedback bad">
            <span className="fb-title">Not checked yet</span>
            {notice}
          </div>
        )}
        {result && (
          <div className={`feedback ${result.ok ? "good" : "bad"}`} data-testid="feedback">
            <span className="fb-title">{result.ok ? "✓ Correct" : "✗ Not quite"}</span>
            {!result.ok && (
              <>
                Answer: <span className="fb-answer">{result.correct}</span>
                {others.length > 0 && (
                  <>
                    <br />
                    <span className="small muted">Also accepted: {others.join(" · ")}</span>
                  </>
                )}
                <br />
              </>
            )}
            <span className="small">{item.explain}</span>
          </div>
        )}
        {saveError && <p className="small" style={{ color: "var(--bad)" }}>Couldn't save to the server: {saveError}</p>}

        <div className="qactions">
          <span className="hint">
            {item.type === "choice" && (
              <>
                <kbd>1</kbd>–<kbd>{opts.length}</kbd> to answer ·{" "}
              </>
            )}
            <kbd>Enter</kbd> to check / continue
          </span>
          {checked ? (
            <button className="btn" onClick={next}>
              {pos + 1 < set.items.length ? "Next →" : "See results"}
            </button>
          ) : (
            item.type !== "choice" && (
              <button className="btn" onClick={answerText}>
                Check
              </button>
            )
          )}
        </div>
      </div>
    </>
  );
}

function Results({
  set,
  results,
  outcome,
  saveError,
  onAgain,
}: {
  set: PracticeSet;
  results: Result[];
  outcome: SessionOutcome | "pending";
  saveError: string | null;
  onAgain: () => void;
}) {
  const { overview } = useAppData();
  const correct = results.filter((r) => r.ok).length;
  const total = results.length;
  const score = total ? correct / total : 0;
  const cls = score >= MASTERY ? "score-good" : score >= 0.5 ? "score-mid" : "score-bad";
  const wrong = results.filter((r) => !r.ok);
  const topicProgress = outcome !== "pending" ? outcome.scheduled.find((s) => s.topicId === set.topicId)?.progress : undefined;
  const order = overview?.topics ?? [];
  const idx = order.findIndex((t) => t.id === set.topicId);
  const nextTopic = idx >= 0 ? order[idx + 1] : undefined;

  return (
    <>
      <p className="kicker">Session complete</p>
      <h1>{set.title}</h1>
      <div className={`score-big ${cls}`} data-testid="score">
        {correct} / {total}
      </div>
      <p className="subtitle">
        {score >= MASTERY
          ? "Solid. This moves up the review schedule."
          : score >= 0.5
            ? "Getting there. The mistakes below go into your review queue."
            : "Re-read the rules, then try again. Mistakes are logged for review."}
      </p>
      {set.mode === "topic" && topicProgress && (
        <p className="muted small">
          Next review of this topic: {relDue(topicProgress.due)} (box {topicProgress.box} of {INTERVALS.length}).
        </p>
      )}
      {outcome !== "pending" && set.mode !== "topic" && outcome.scheduled.length > 0 && (
        <p className="muted small">
          Rescheduled {outcome.scheduled.length} topic{outcome.scheduled.length === 1 ? "" : "s"} based on this session.
        </p>
      )}
      {saveError && <p className="small" style={{ color: "var(--bad)" }}>Some answers may not have been saved: {saveError}</p>}

      {wrong.length > 0 && (
        <>
          <h2>Review your mistakes</h2>
          <ul className="review-list">
            {wrong.map((r, i) => (
              <li key={i}>
                <div className="q">{r.item.q}</div>
                <div className="small">
                  You: <span className="yours">{r.given || "(empty)"}</span> · Correct: <span className="ans">{r.correct}</span>
                </div>
                <div className="small muted">
                  {r.item.explain} <Link to={`/topics/${r.item.topicId}`}>Rules →</Link>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="btn-row" style={{ marginTop: "2rem" }}>
        <button className="btn" onClick={onAgain}>
          {set.mode === "topic" ? "Try again" : "Another round"}
        </button>
        {set.mode === "topic" && nextTopic && (
          <Link className="btn btn-ghost" to={`/topics/${nextTopic.id}`}>
            Next topic: {nextTopic.title} →
          </Link>
        )}
        <Link className="btn btn-quiet" to="/">
          Home
        </Link>
      </div>
    </>
  );
}
