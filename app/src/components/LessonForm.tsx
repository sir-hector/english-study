import { useState, type FormEvent } from "react";
import type { LessonRow } from "../../shared/api-types.ts";
import { api } from "../api.ts";
import { useAppData } from "../data.tsx";
import { todayIso } from "../format.ts";
import { TopicSelect } from "./lessons.tsx";

interface Row {
  key: number;
  wrong: string;
  right: string;
  topic: string;
}

let nextKey = 1;
const blank = (): Row => ({ key: nextKey++, wrong: "", right: "", topic: "" });

export function LessonForm({ onSaved, onCancel }: { onSaved: (l: LessonRow) => void; onCancel: () => void }) {
  const { refresh } = useAppData();
  const [date, setDate] = useState(todayIso());
  const [title, setTitle] = useState("");
  const [tutor, setTutor] = useState("");
  const [notes, setNotes] = useState("");
  const [rows, setRows] = useState<Row[]>([blank()]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return setError("Give the lesson a title.");
    setSaving(true);
    setError(null);
    try {
      const saved = await api.createLesson({
        date,
        title: title.trim(),
        tutor: tutor.trim() || null,
        notes,
        corrections: rows
          .filter((r) => r.wrong.trim() || r.right.trim())
          .map((r) => ({ wrong: r.wrong, right: r.right, topic_id: r.topic || null })),
      });
      void refresh();
      onSaved(saved);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={(e) => void submit(e)} aria-label="Add lesson">
      <div className="form-grid">
        <div className="field">
          <label htmlFor="l-date">Date</label>
          <input id="l-date" className="input" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="l-title">Title</label>
          <input id="l-title" className="input" required placeholder="e.g. Negotiating deadlines" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="l-tutor">Tutor (optional)</label>
        <input id="l-tutor" className="input" value={tutor} onChange={(e) => setTutor(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="l-notes">Notes</label>
        <textarea id="l-notes" className="input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What you talked about, what to remember…" />
      </div>
      <div className="field-label" style={{ marginBottom: "0.4rem" }}>Corrections</div>
      {rows.map((r, i) => (
        <div className="corr-row" key={r.key}>
          <input className="input" aria-label={`Correction ${i + 1}: what you said`} placeholder="What you said (wrong)" value={r.wrong} onChange={(e) => update(r.key, { wrong: e.target.value })} />
          <input className="input" aria-label={`Correction ${i + 1}: correct version`} placeholder="Correct version" value={r.right} onChange={(e) => update(r.key, { right: e.target.value })} />
          <TopicSelect label={`Correction ${i + 1}: topic`} value={r.topic} onChange={(v) => update(r.key, { topic: v })} placeholder="Topic (optional)" />
          <button type="button" className="icon-btn" aria-label={`Remove correction ${i + 1}`} onClick={() => setRows((rs) => (rs.length > 1 ? rs.filter((x) => x.key !== r.key) : [blank()]))}>
            ✕
          </button>
        </div>
      ))}
      <div className="btn-row" style={{ marginTop: "0.75rem" }}>
        <button type="button" className="btn btn-quiet" onClick={() => setRows((rs) => [...rs, blank()])}>
          + Add correction
        </button>
        <span style={{ flex: 1 }} />
        <button type="button" className="btn btn-quiet" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn" disabled={saving}>
          {saving ? "Saving…" : "Save lesson"}
        </button>
      </div>
      {error && <p className="small" style={{ color: "var(--bad)", marginTop: "0.5rem" }}>{error}</p>}
    </form>
  );
}
