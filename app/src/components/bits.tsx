import type { ReactNode } from "react";
import type { TopicProgress, TopicStatus } from "../../shared/logic.ts";
import { pct } from "../format.ts";

export function Status({ status, due, progress }: { status: TopicStatus; due: boolean; progress: TopicProgress | null }) {
  if (status === "new" || !progress) {
    return (
      <span className="status">
        <span className="dot" />
        new
      </span>
    );
  }
  return (
    <span className="status">
      <span className={`dot ${due ? "due" : status}`} />
      {due ? "review due" : status} · {pct(progress.best)}
    </span>
  );
}

export function FlagPills({ corrections, practised, l1 }: { corrections: number; practised: number; l1: boolean }) {
  return (
    <>
      {corrections > 0 ? (
        <span className="pill pill-preply" title="Your Preply tutor corrected this">
          Preply ×{corrections}
        </span>
      ) : practised > 0 ? (
        <span className="pill pill-preply" title="Practised in your Preply lessons">
          Preply
        </span>
      ) : null}
      {l1 && (
        <span className="pill pill-l1" title="Classic trap for Polish speakers">
          PL trap
        </span>
      )}
    </>
  );
}

export function Stat({ n, label }: { n: ReactNode; label: string }) {
  return (
    <div className="stat">
      <div className="stat-num">{n}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export function Loading({ what = "Loading…" }: { what?: string }) {
  return <p className="loading">{what}</p>;
}

export function ErrorBox({ error }: { error: string }) {
  return (
    <div className="feedback bad">
      <span className="fb-title">Something went wrong</span>
      {error}
    </div>
  );
}

/** A correction as "✗ wrong → ✓ right", falling back to the note for evidence-only rows. */
export function CorrectionText({ wrong, right, note }: { wrong: string | null; right: string | null; note: string }) {
  if (!wrong && !right) return <span>{note}</span>;
  return (
    <span>
      {wrong && <span className="c-wrong">{wrong}</span>}
      {wrong && right && <span className="c-arrow"> → </span>}
      {right && <span className="c-right">{right}</span>}
      {note && <span className="muted small"> · {note}</span>}
    </span>
  );
}
