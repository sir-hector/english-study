import { useState } from "react";
import { Link } from "react-router";
import type { CorrectionRow, LessonRow } from "../../shared/api-types.ts";
import { api } from "../api.ts";
import { useAppData } from "../data.tsx";
import { fmtDate } from "../format.ts";
import { CorrectionText } from "./bits.tsx";

/** <select> of all topics grouped by category. */
export function TopicSelect({
  value,
  onChange,
  className = "input",
  placeholder = "— no topic —",
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  className?: string;
  placeholder?: string;
  label: string;
}) {
  const { overview } = useAppData();
  return (
    <select className={className} value={value} aria-label={label} onChange={(e) => onChange(e.target.value)}>
      <option value="">{placeholder}</option>
      {overview?.categories.map((c) => (
        <optgroup key={c.id} label={c.title}>
          {overview.topics
            .filter((t) => t.categoryId === c.id)
            .map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
        </optgroup>
      ))}
    </select>
  );
}

export function CorrectionItem({ c, onChanged }: { c: CorrectionRow; onChanged: () => void }) {
  const { refresh } = useAppData();
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const assign = async (topicId: string) => {
    setSaving(true);
    setErr(null);
    try {
      await api.assignCorrection(c.id, topicId || null);
      onChanged();
      void refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  };
  return (
    <li>
      <span>
        {c.kind === "practised" && <span className="pill">practised</span>} <CorrectionText wrong={c.wrong} right={c.right} note={c.note} />
      </span>
      <span>
        {c.topicId ? (
          <Link className="pill pill-preply" to={`/topics/${c.topicId}`}>
            {c.topicTitle}
          </Link>
        ) : (
          <TopicSelect
            label="Assign a grammar topic"
            className="input topic-picker"
            placeholder={saving ? "Saving…" : "Assign topic…"}
            value=""
            onChange={(v) => void assign(v)}
          />
        )}
        {err && <span className="small" style={{ color: "var(--bad)" }}> {err}</span>}
      </span>
    </li>
  );
}

export function LessonCard({ lesson, onChanged, full = false }: { lesson: LessonRow; onChanged: () => void; full?: boolean }) {
  const vocab = full ? lesson.vocabulary : lesson.vocabulary.slice(0, 14);
  return (
    <li className="lesson">
      <div className="lesson-head">
        <Link className="lesson-title" to={`/lessons/${lesson.id}`}>
          {lesson.title}
        </Link>
        <span className="lesson-date">
          {fmtDate(lesson.date)}
          {lesson.tutor ? ` · ${lesson.tutor}` : ""} · <span className="source-tag">{lesson.source}</span>
        </span>
      </div>
      {lesson.notes && <p className={`lesson-notes ${full ? "" : "clamp"}`}>{lesson.notes}</p>}
      {lesson.corrections.length > 0 && (
        <ul className="corr-list">
          {lesson.corrections.map((c) => (
            <CorrectionItem key={c.id} c={c} onChanged={onChanged} />
          ))}
        </ul>
      )}
      {!full && vocab.length > 0 && (
        <div className="vocab-chips">
          {vocab.map((v) => (
            <span key={v.id} className="vocab-chip" title={v.polish}>
              {v.english}
            </span>
          ))}
          {lesson.vocabulary.length > vocab.length && (
            <Link className="vocab-chip" to={`/lessons/${lesson.id}`}>
              +{lesson.vocabulary.length - vocab.length} more
            </Link>
          )}
        </div>
      )}
    </li>
  );
}
