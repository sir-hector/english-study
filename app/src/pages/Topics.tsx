import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import type { TopicSummary } from "../../shared/api-types.ts";
import { FlagPills, Loading, Status } from "../components/bits.tsx";
import { useAppData } from "../data.tsx";
import { useTitle } from "../hooks.ts";

const LEVELS = ["all", "A2", "B1", "B2"] as const;
const STATUSES = ["all", "new", "learning", "mastered", "due"] as const;

export function Topics() {
  useTitle("Topics");
  const { overview, refresh } = useAppData();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const level = params.get("level") ?? "all";
  const status = params.get("status") ?? "all";
  useEffect(() => {
    void refresh();
  }, [refresh]);

  const set = (key: string, val: string) => {
    const next = new URLSearchParams(params);
    if (!val || val === "all") next.delete(key);
    else next.set(key, val);
    setParams(next, { replace: true });
  };

  if (!overview) return <Loading />;

  const matches = (t: TopicSummary) => {
    if (level !== "all" && t.level !== level) return false;
    if (status === "due" && !t.due) return false;
    if (status !== "all" && status !== "due" && t.status !== status) return false;
    if (q && !t.searchText.includes(q.toLowerCase())) return false;
    return true;
  };
  const sections = overview.categories
    .map((c) => ({ c, topics: overview.topics.filter((t) => t.categoryId === c.id && matches(t)) }))
    .filter((s) => s.topics.length);

  return (
    <>
      <p className="kicker">Curriculum</p>
      <h1>All topics</h1>
      <p className="subtitle">Grouped by category, in curriculum order.</p>
      <div className="filters" role="search" style={{ marginTop: 0 }}>
        <input
          type="search"
          aria-label="Search topics"
          placeholder="Search topics, e.g. articles, since, would…"
          value={q}
          onChange={(e) => set("q", e.target.value)}
        />
        {LEVELS.map((v) => (
          <button key={v} className="chip" aria-pressed={level === v} onClick={() => set("level", v)}>
            {v === "all" ? "All levels" : v}
          </button>
        ))}
        {STATUSES.map((v) => (
          <button key={v} className="chip" aria-pressed={status === v} onClick={() => set("status", v)}>
            {v === "all" ? "Any status" : v}
          </button>
        ))}
      </div>

      {sections.length === 0 && <p className="empty">No topics match these filters.</p>}
      {sections.map(({ c, topics }) => (
        <section key={c.id}>
          <h2>{c.title}</h2>
          <p className="cat-blurb">{c.blurb}</p>
          <ul className="topic-list">
            {topics.map((t) => (
              <li key={t.id}>
                <Link className="topic-row" to={`/topics/${t.id}`}>
                  <span className="topic-num">{t.position}</span>
                  <span className="topic-main">
                    <div className="topic-title">{t.title}</div>
                    <div className="topic-sum">{t.summary}</div>
                  </span>
                  <span className="topic-meta">
                    <FlagPills corrections={t.correctionCount} practised={t.practisedCount} l1={t.l1} />
                    <span className="pill">{t.level}</span>
                    <Status status={t.status} due={t.due} progress={t.progress} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
