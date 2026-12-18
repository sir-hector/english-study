import { useNavigate, useSearchParams } from "react-router";
import { api } from "../api.ts";
import { ErrorBox, Loading, Stat } from "../components/bits.tsx";
import { LessonForm } from "../components/LessonForm.tsx";
import { LessonCard } from "../components/lessons.tsx";
import { useLoad, useTitle } from "../hooks.ts";

export function Lessons() {
  useTitle("Lessons");
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const { data, error, reload } = useLoad(api.lessons, []);
  const adding = params.get("new") === "1";
  const unassignedOnly = params.get("unassigned") === "1";
  const withCorrections = params.get("corrections") === "1";
  const q = params.get("q") ?? "";

  const toggle = (key: string, on: boolean) => {
    const next = new URLSearchParams(params);
    if (on) next.set(key, "1");
    else next.delete(key);
    setParams(next, { replace: true });
  };

  if (error) return <ErrorBox error={error} />;
  if (!data) return <Loading />;

  const totalCorr = data.reduce((s, l) => s + l.corrections.filter((c) => c.kind === "correction").length, 0);
  const unassigned = data.reduce((s, l) => s + l.corrections.filter((c) => !c.topicId).length, 0);
  const vocab = data.reduce((s, l) => s + l.vocabulary.length, 0);
  const shown = data.filter((l) => {
    if (unassignedOnly && !l.corrections.some((c) => !c.topicId)) return false;
    if (withCorrections && !l.corrections.length) return false;
    if (q) {
      const hay = [l.title, l.notes, ...l.vocabulary.map((v) => v.english), ...l.corrections.map((c) => `${c.wrong} ${c.right} ${c.note}`)]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <>
      <p className="kicker">Preply log</p>
      <h1>Lessons</h1>
      <p className="subtitle">Every lesson with the corrections and vocabulary that came out of it. Corrections drive topic priority.</p>
      <div className="stats">
        <Stat n={data.length} label="lessons" />
        <Stat n={totalCorr} label="tutor corrections" />
        <Stat n={unassigned} label="unassigned" />
        <Stat n={vocab} label="linked words" />
      </div>

      {adding ? (
        <LessonForm onCancel={() => toggle("new", false)} onSaved={(l) => navigate(`/lessons/${l.id}`)} />
      ) : (
        <div className="btn-row" style={{ margin: "1rem 0 1.5rem" }}>
          <button className="btn" onClick={() => toggle("new", true)}>
            + Add lesson
          </button>
        </div>
      )}

      <div className="filters" style={{ marginTop: 0 }}>
        <input
          type="search"
          aria-label="Search lessons"
          placeholder="Search titles, notes, words, corrections…"
          value={q}
          onChange={(e) => {
            const next = new URLSearchParams(params);
            if (e.target.value) next.set("q", e.target.value);
            else next.delete("q");
            setParams(next, { replace: true });
          }}
        />
        <button className="chip" aria-pressed={withCorrections} onClick={() => toggle("corrections", !withCorrections)}>
          With corrections
        </button>
        <button className="chip" aria-pressed={unassignedOnly} onClick={() => toggle("unassigned", !unassignedOnly)}>
          Unassigned {unassigned > 0 && `(${unassigned})`}
        </button>
      </div>

      {shown.length === 0 ? (
        <p className="empty">No lessons match.</p>
      ) : (
        <ul className="lesson-list" style={{ marginTop: "1rem" }}>
          {shown.map((l) => (
            <LessonCard key={l.id} lesson={l} onChanged={reload} />
          ))}
        </ul>
      )}
    </>
  );
}
