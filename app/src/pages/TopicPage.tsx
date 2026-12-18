import { Link, useParams } from "react-router";
import { MASTERY } from "../../shared/logic.ts";
import { api } from "../api.ts";
import { CorrectionText, ErrorBox, FlagPills, Loading, Status } from "../components/bits.tsx";
import { fmtDate, pct, relDue } from "../format.ts";
import { useLoad, useTitle } from "../hooks.ts";

export function TopicPage() {
  const { id = "" } = useParams();
  const { data: t, error } = useLoad(() => api.topic(id), [id]);
  useTitle(t?.title ?? "Topic");
  if (error) return <ErrorBox error={error} />;
  if (!t || t.id !== id) return <Loading />;

  const corrections = t.evidence.filter((e) => e.kind === "correction").length;
  return (
    <>
      <div className="breadcrumb">
        <Link to="/topics">← All topics</Link>
      </div>
      <p className="kicker">
        {t.categoryTitle} · {t.level} · Topic {t.position}
      </p>
      <h1>{t.title}</h1>
      <p className="subtitle">{t.summary}</p>
      <div className="btn-row">
        <FlagPills corrections={corrections} practised={t.evidence.length - corrections} l1={t.l1} />{" "}
        <Status status={t.status} due={t.due} progress={t.progress} />
        {t.progress?.attempts ? <span className="muted small">· next review {relDue(t.progress.due)}</span> : null}
      </div>

      {t.evidence.length > 0 && (
        <div className="callout preply">
          <span className="callout-label">From your Preply lessons</span>
          <ul>
            {t.evidence.map((e) => (
              <li key={e.id}>
                <strong>{e.kind === "correction" ? "Corrected" : "Practised"}</strong> ·{" "}
                <CorrectionText wrong={e.wrong} right={e.right} note={e.note} />{" "}
                <span className="muted small">
                  (<Link to={`/lessons/${e.lessonId}`}>{e.lessonTitle}</Link>, {fmtDate(e.lessonDate)})
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="callout trap">
        <span className="callout-label">Why this is hard for Polish speakers</span>
        <p>{t.polishTrap}</p>
      </div>

      {t.rules.map((r, n) => (
        <section key={n}>
          <h2>
            {n + 1}. {r.heading}
          </h2>
          {/* Rule bodies are curated HTML from grammar/data/*.js, not user input. */}
          <div className="rule-body" dangerouslySetInnerHTML={{ __html: r.body }} />
          {r.examples.length > 0 && (
            <ul className="examples">
              {r.examples.map((x, i) => (
                <li key={i}>
                  {x.en}
                  {x.note && <span className="ex-note">{x.note}</span>}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <h2>Common mistakes</h2>
      <table className="mistakes">
        <tbody>
          {t.mistakes.map((m, i) => (
            <tr key={i}>
              <td className="wrong">✗ {m.wrong}</td>
              <td>
                <span className="right">✓ {m.right}</span>
                <div className="why">{m.why}</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="practice-cta">
        <div>
          <strong>Practise: {t.exercises.length} questions</strong>
          <div className="muted small">
            Score {pct(MASTERY)}+ to move it up the review schedule.
            {t.progress?.attempts ? ` Best so far: ${pct(t.progress.best)}.` : ""}
          </div>
        </div>
        <Link className="btn" to={`/practice/topic/${t.id}`}>
          Start practice →
        </Link>
      </div>

      <div className="topic-pager">
        <span>{t.prev && <Link to={`/topics/${t.prev.id}`}>← {t.prev.title}</Link>}</span>
        <span>{t.next && <Link to={`/topics/${t.next.id}`}>{t.next.title} →</Link>}</span>
      </div>
    </>
  );
}
