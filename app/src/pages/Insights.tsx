import { Link } from "react-router";
import type { Insights as InsightsData } from "../../shared/api-types.ts";
import { MASTERY } from "../../shared/logic.ts";
import { api } from "../api.ts";
import { CorrectionText, ErrorBox, Loading } from "../components/bits.tsx";
import { fmtDate, pct } from "../format.ts";
import { useLoad, useTitle } from "../hooks.ts";

const accClass = (a: number) => (a >= MASTERY ? "seg-good" : a >= 0.5 ? "seg-warn" : "seg-bad");
const shortWeek = (w: string) => new Date(`${w}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export function Insights() {
  useTitle("Insights");
  const { data, error } = useLoad(api.insights, []);
  if (error) return <ErrorBox error={error} />;
  if (!data) return <Loading />;
  const maxCorr = Math.max(1, ...data.correctionsByTopic.map((r) => r.corrections + r.practised));

  return (
    <>
      <p className="kicker">Insights</p>
      <h1>What keeps coming back</h1>
      <p className="subtitle">Where the tutor corrects you, where practice is still shaky, and how steady your rhythm is.</p>

      <h2>Activity per week</h2>
      <ActivityChart data={data} />

      <h2>Corrections per topic</h2>
      <p className="muted small">
        Tutor corrections (dark) and topics practised in lessons (light), from your lesson log.
        {data.unassignedCorrections > 0 && (
          <>
            {" "}
            {data.unassignedCorrections} correction{data.unassignedCorrections === 1 ? " is" : "s are"} not linked to a topic yet:{" "}
            <Link to="/lessons?unassigned=1">assign them</Link>.
          </>
        )}
      </p>
      {data.correctionsByTopic.length === 0 ? (
        <p className="empty">No corrections logged yet.</p>
      ) : (
        <div className="bars">
          {data.correctionsByTopic.map((r) => (
            <div key={r.topicId}>
              <div className="bar-row">
                <Link className="bar-label" to={`/topics/${r.topicId}`} title={r.title}>
                  {r.title}
                </Link>
                <div className="bar-track" title={`${r.corrections} corrections, ${r.practised} practised, across ${r.lessons} lessons`}>
                  <span className="seg-correction" style={{ width: `${(r.corrections / maxCorr) * 100}%` }} />
                  <span className="seg-practised" style={{ width: `${(r.practised / maxCorr) * 100}%` }} />
                </div>
                <span className="bar-val">
                  {r.corrections}
                  {r.practised ? `+${r.practised}` : ""}
                </span>
              </div>
              {r.corrections > 1 && (
                <div className="examples-mini">
                  {r.examples.map((e, i) => (
                    <div key={i}>
                      <CorrectionText wrong={e.wrong} right={e.right} note={e.note} /> <span className="muted">({fmtDate(e.date)})</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="legend">
            <span><i className="seg-correction" />corrected</span>
            <span><i className="seg-practised" />practised</span>
          </div>
        </div>
      )}

      <h2>Weakest topics</h2>
      {data.weakest.length === 0 ? (
        <p className="empty">Answer at least 5 questions in a topic to see it ranked here.</p>
      ) : (
        <div className="card-grid">
          {data.weakest.map((w) => (
            <div className="card" key={w.topicId}>
              <div className="card-title">
                <Link to={`/topics/${w.topicId}`}>{w.title}</Link>
              </div>
              <div className="bar-track" style={{ margin: "0.4rem 0" }}>
                <span className={accClass(w.accuracy)} style={{ width: `${w.accuracy * 100}%` }} />
              </div>
              <div className="small muted">
                {pct(w.accuracy)} of {w.attempts} answers · {w.openMistakes} open mistake{w.openMistakes === 1 ? "" : "s"}
                {w.corrections ? ` · tutor corrected ${w.corrections}×` : ""}
              </div>
              <Link className="small" to={`/practice/topic/${w.topicId}`}>
                Practise →
              </Link>
            </div>
          ))}
        </div>
      )}

      <h2>Accuracy per topic over time</h2>
      {data.accuracyByTopic.length === 0 ? (
        <p className="empty">No practice answers yet.</p>
      ) : (
        <>
          <p className="muted small">One bar per week (last 12), height = share of correct answers. Grey stubs = no practice that week.</p>
          <div className="bars">
            {data.accuracyByTopic.map((t) => (
              <div className="bar-row" key={t.topicId}>
                <Link className="bar-label" to={`/topics/${t.topicId}`} title={t.title}>
                  {t.title}
                </Link>
                <span className="spark" aria-label={`Weekly accuracy for ${t.title}`}>
                  {t.weeks.map((w) => (
                    <span
                      key={w.week}
                      className={w.attempts ? accClass(w.accuracy) : undefined}
                      style={{ height: w.attempts ? `${Math.max(12, w.accuracy * 100)}%` : "8%" }}
                      title={w.attempts ? `${shortWeek(w.week)}: ${pct(w.accuracy)} of ${w.attempts}` : `${shortWeek(w.week)}: no practice`}
                    />
                  ))}
                </span>
                <span className="bar-val" title={`${t.attempts} answers`}>
                  {pct(t.accuracy)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

function ActivityChart({ data }: { data: InsightsData }) {
  const W = 640;
  const H = 190;
  const pad = { l: 28, r: 8, t: 12, b: 48 };
  const n = data.activity.length;
  const max = Math.max(4, ...data.activity.map((a) => a.attempts));
  const bw = (W - pad.l - pad.r) / n;
  const labelEvery = Math.ceil(n / 8);
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / max);
  const totalAttempts = data.activity.reduce((s, a) => s + a.attempts, 0);
  const totalLessons = data.activity.reduce((s, a) => s + a.lessons, 0);
  return (
    <>
      <p className="muted small">
        Last {n} weeks: {totalAttempts} answers, {totalLessons} lesson{totalLessons === 1 ? "" : "s"}. Bars = answers (green correct,
        red wrong); dots = lessons that week.
      </p>
      <svg className="weekchart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Answers and lessons per week">
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1={pad.l} x2={W - pad.r} y1={y(max * f)} y2={y(max * f)} stroke="var(--rule)" />
            <text x={pad.l - 4} y={y(max * f) + 3} textAnchor="end">
              {Math.round(max * f)}
            </text>
          </g>
        ))}
        {data.activity.map((a, i) => {
          const x = pad.l + i * bw + bw * 0.18;
          const w = Math.max(2, bw * 0.64);
          return (
            <g key={a.week}>
              <title>{`${shortWeek(a.week)}: ${a.attempts} answers (${a.correct} correct), ${a.lessons} lessons, ${a.corrections} corrections`}</title>
              <rect x={x} y={y(a.correct)} width={w} height={y(0) - y(a.correct)} fill="var(--good)" rx="2" />
              <rect x={x} y={y(a.attempts)} width={w} height={y(a.correct) - y(a.attempts)} fill="var(--bad)" opacity="0.75" rx="2" />
              {Array.from({ length: Math.min(a.lessons, 3) }, (_, k) => (
                <circle key={k} cx={x + w / 2} cy={H - pad.b + 8 + k * 7} r={Math.min(3, bw / 3)} fill="var(--accent)" />
              ))}
              {(n - 1 - i) % labelEvery === 0 && (
                <text x={i === n - 1 ? W - pad.r : x + w / 2} y={H - 4} textAnchor={i === n - 1 ? "end" : "middle"}>
                  {shortWeek(a.week)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </>
  );
}
