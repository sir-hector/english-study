import { Link, useParams } from "react-router";
import { api } from "../api.ts";
import { ErrorBox, Loading } from "../components/bits.tsx";
import { LessonCard } from "../components/lessons.tsx";
import { fmtDate } from "../format.ts";
import { useLoad, useTitle } from "../hooks.ts";

export function LessonDetail() {
  const id = Number(useParams().id);
  const { data: l, error, reload } = useLoad(() => api.lesson(id), [id]);
  useTitle(l?.title ?? "Lesson");
  if (error) return <ErrorBox error={error} />;
  if (!l) return <Loading />;

  const topics = [...new Map(l.corrections.filter((c) => c.topicId).map((c) => [c.topicId!, c.topicTitle ?? c.topicId!])).entries()];
  return (
    <>
      <div className="breadcrumb">
        <Link to="/lessons">← All lessons</Link>
      </div>
      <p className="kicker">
        Lesson · {fmtDate(l.date)} · {l.source}
      </p>
      <h1>{l.title}</h1>
      {l.tutor && <p className="subtitle">with {l.tutor}</p>}

      <ul className="lesson-list" style={{ marginTop: "1.5rem" }}>
        <LessonCard lesson={l} onChanged={reload} full />
      </ul>
      {l.corrections.length === 0 && <p className="muted small">No corrections logged for this lesson.</p>}

      {topics.length > 0 && (
        <>
          <h2>Practise what came up</h2>
          <div className="btn-row">
            {topics.map(([tid, title]) => (
              <Link key={tid} className="btn btn-ghost" to={`/practice/topic/${tid}`}>
                {title} →
              </Link>
            ))}
          </div>
        </>
      )}

      <h2>Vocabulary ({l.vocabulary.length})</h2>
      {l.vocabulary.length === 0 ? (
        <p className="empty">No Anki cards linked to this lesson.</p>
      ) : (
        <table className="vocab-table">
          <thead>
            <tr>
              <th>English</th>
              <th>Polish</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            {l.vocabulary.map((v) => (
              <tr key={v.id}>
                <td>
                  <div className="en">{v.english}</div>
                  <div className="muted small mono">{v.grammar}</div>
                </td>
                <td>{v.polish}</td>
                <td className="small">{v.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
