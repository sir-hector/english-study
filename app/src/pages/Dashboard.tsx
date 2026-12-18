import { useEffect } from "react";
import { Link } from "react-router";
import { FlagPills, Loading, Stat, Status } from "../components/bits.tsx";
import { useAppData } from "../data.tsx";
import { useTitle } from "../hooks.ts";

export function Dashboard() {
  useTitle("");
  const { overview, refresh } = useAppData();
  useEffect(() => {
    void refresh();
  }, [refresh]);
  if (!overview) return <Loading />;

  const { topics, stats } = overview;
  const total = topics.length || 1;
  const priority = topics
    .filter((t) => t.priority > 0)
    .sort((a, b) => b.priority - a.priority || a.position - b.position)
    .slice(0, 9);
  const reviewCount = Math.min(15, stats.due * 3 + stats.openMistakes);
  const first = priority[0] ?? topics[0];

  return (
    <>
      <p className="kicker">B2 → C1 · Grammar foundations</p>
      <h1>Grammar Fundamentals</h1>
      <p className="subtitle">
        {topics.length} core topics. The ones your Preply tutor corrected are marked, so start there.
      </p>

      <div className="stats">
        <Stat n={stats.mastered} label="mastered" />
        <Stat n={stats.learning} label="learning" />
        <Stat n={stats.due} label="due for review" />
        <Stat n={stats.openMistakes} label="open mistakes" />
      </div>
      <div className="progress-track" title="mastered / learning / new">
        <span className="seg-mastered" style={{ width: `${(stats.mastered / total) * 100}%` }} />
        <span className="seg-learning" style={{ width: `${(stats.learning / total) * 100}%` }} />
      </div>

      <div className="btn-row">
        {stats.due || stats.openMistakes ? (
          <Link className="btn" to="/practice/review">
            Start review ({reviewCount} questions)
          </Link>
        ) : (
          first && (
            <Link className="btn" to={`/topics/${first.id}`}>
              Start with your top priority
            </Link>
          )
        )}
        <Link className="btn btn-ghost" to="/practice/mixed">
          Mixed practice
        </Link>
        <Link className="btn btn-quiet" to="/topics">
          Browse all topics
        </Link>
      </div>

      {stats.unassigned > 0 && (
        <p className="callout preply small" style={{ marginTop: "1.5rem" }}>
          <span className="callout-label">Needs a topic</span>
          {stats.unassigned} lesson correction{stats.unassigned === 1 ? "" : "s"} not linked to a grammar topic yet.{" "}
          <Link to="/lessons?unassigned=1">Assign them on the Lessons page →</Link>
        </p>
      )}

      {priority.length > 0 && (
        <>
          <h2>Start here: from your Preply lessons</h2>
          <p className="muted small">
            Ranked by your lesson log: each tutor correction counts 3, each topic practised in a lesson 1, and classic
            Polish-speaker traps 2.
          </p>
          <div className="priority-grid">
            {priority.map((t) => (
              <Link key={t.id} className="pcard" to={`/topics/${t.id}`}>
                <div>
                  <FlagPills corrections={t.correctionCount} practised={t.practisedCount} l1={t.l1} />{" "}
                  <Status status={t.status} due={t.due} progress={t.progress} />
                </div>
                <div className="pcard-title">{t.title}</div>
                <p className="pcard-note">
                  {t.firstNote ?? "Polish has no direct equivalent, so this is a frequent source of errors."}
                </p>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}
