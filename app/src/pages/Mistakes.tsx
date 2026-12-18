import { Link } from "react-router";
import type { MistakeEntry } from "../../shared/api-types.ts";
import { displayAnswer } from "../../shared/logic.ts";
import { api } from "../api.ts";
import { ErrorBox, Loading } from "../components/bits.tsx";
import { useLoad, useTitle } from "../hooks.ts";

const correctOf = (m: MistakeEntry) =>
  m.exercise.type === "choice" ? (m.exercise.options?.[m.exercise.answer ?? 0] ?? "") : displayAnswer(m.exercise.answers ?? []);

export function Mistakes() {
  useTitle("Mistakes");
  const { data, error } = useLoad(api.mistakes, []);
  if (error) return <ErrorBox error={error} />;
  if (!data) return <Loading />;

  const groups = new Map<string, MistakeEntry[]>();
  for (const m of data) groups.set(m.exercise.topicId, [...(groups.get(m.exercise.topicId) ?? []), m]);
  const sorted = [...groups.values()].sort((a, b) => b.length - a.length);

  return (
    <>
      <p className="kicker">Mistake log</p>
      <h1>Your mistakes</h1>
      <p className="subtitle">Every wrong answer lands here. Answer it correctly twice in a row and it leaves the list.</p>
      {!data.length ? (
        <p className="empty">No open mistakes yet. Practise a topic and come back.</p>
      ) : (
        <>
          <div className="btn-row">
            <Link className="btn" to="/practice/mistakes">
              Practise these ({Math.min(20, data.length)})
            </Link>
          </div>
          {sorted.map((list) => {
            const first = list[0]!;
            return (
              <section key={first.exercise.topicId}>
                <h2>
                  <Link to={`/topics/${first.exercise.topicId}`}>{first.exercise.topicTitle}</Link>{" "}
                  <span className="pill">{list.length}</span>
                </h2>
                <ul className="review-list">
                  {list.map((m) => (
                    <li key={m.exercise.id}>
                      <div className="q">{m.exercise.q}</div>
                      <div className="small">
                        Last answer: <span className="yours">{m.lastGiven || "(empty)"}</span> · Correct:{" "}
                        <span className="ans">{correctOf(m)}</span>{" "}
                        <span className="muted">
                          · missed {m.count}×{m.streak > 0 ? ` · ${m.streak} correct in a row` : ""}
                        </span>
                      </div>
                      <div className="small muted">{m.exercise.explain}</div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </>
      )}
    </>
  );
}
