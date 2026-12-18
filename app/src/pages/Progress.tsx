import { useState, type ChangeEvent } from "react";
import { Link } from "react-router";
import { api } from "../api.ts";
import { ErrorBox, Loading, Stat, Status } from "../components/bits.tsx";
import { useAppData } from "../data.tsx";
import { pct, relDue } from "../format.ts";
import { useLoad, useTitle } from "../hooks.ts";

export function Progress() {
  useTitle("Progress");
  const { refresh } = useAppData();
  const { data, error, reload } = useLoad(api.progress, []);
  const [armed, setArmed] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const reset = async () => {
    if (!armed) return setArmed(true);
    await api.reset();
    setArmed(false);
    setMsg({ ok: true, text: "All practice progress erased. Lessons and corrections were kept." });
    reload();
    void refresh();
  };

  const importFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      const r = await api.importPrototypeProgress(JSON.parse(await f.text()));
      setMsg({ ok: true, text: `Imported ${r.topicsImported} topics, ${r.mistakesImported} mistakes, ${r.sessionsImported} sessions.` });
      reload();
      void refresh();
    } catch (err) {
      setMsg({ ok: false, text: `Could not import: ${err instanceof Error ? err.message : String(err)}` });
    }
  };

  if (error) return <ErrorBox error={error} />;
  if (!data) return <Loading />;
  return (
    <>
      <p className="kicker">Progress</p>
      <h1>How you're doing</h1>
      <div className="stats">
        <Stat n={data.sessions} label="sessions" />
        <Stat n={data.questions} label="questions answered" />
        <Stat n={data.questions ? pct(data.correct / data.questions) : "-"} label="accuracy" />
        <Stat n={data.daysPractised} label="days practised" />
      </div>

      <h2>All topics</h2>
      <table className="ptable">
        <thead>
          <tr>
            <th>Topic</th>
            <th>Status</th>
            <th>Best</th>
            <th>Last</th>
            <th>Box</th>
            <th>Next review</th>
          </tr>
        </thead>
        <tbody>
          {data.topics.map((t) => (
            <tr key={t.id}>
              <td>
                <Link to={`/topics/${t.id}`}>{t.title}</Link>
              </td>
              <td>
                <Status status={t.status} due={t.due} progress={t.progress} />
              </td>
              <td className="num">{t.progress ? pct(t.progress.best) : "-"}</td>
              <td className="num">{t.progress ? pct(t.progress.last) : "-"}</td>
              <td className="num">{t.progress ? t.progress.box : "-"}</td>
              <td className="small">{t.progress ? relDue(t.progress.due) : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Backup</h2>
      <p className="muted small">
        Everything lives in the local SQLite database (<code>app/data/english.db</code>). Export downloads your attempts, schedule,
        open mistakes and session history as JSON. Import accepts a progress export from the old static prototype.
      </p>
      <div className="btn-row">
        <a className="btn btn-ghost" href="/api/export" download>
          Export progress
        </a>
        <label className="btn btn-ghost">
          Import prototype progress
          <input type="file" accept="application/json" hidden onChange={(e) => void importFile(e)} />
        </label>
        <button
          className="btn btn-quiet"
          onClick={() => void reset()}
          onBlur={() => setArmed(false)}
          style={armed ? { color: "var(--bad)", borderColor: "var(--bad)" } : undefined}
        >
          {armed ? "Click again to erase all practice progress" : "Reset all progress"}
        </button>
      </div>
      {msg && <p className={`feedback ${msg.ok ? "good" : "bad"}`}>{msg.text}</p>}
    </>
  );
}
