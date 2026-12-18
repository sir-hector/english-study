import { DAY } from "../shared/logic.ts";

export const pct = (x: number) => `${Math.round(x * 100)}%`;

export function fmtDate(input: number | string | null | undefined): string {
  if (input === null || input === undefined || input === "") return "-";
  const d = typeof input === "string" ? new Date(`${input}T00:00:00`) : new Date(input);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: typeof input === "string" ? "numeric" : undefined });
}

export function relDue(ts: number, now = Date.now()): string {
  const d = Math.ceil((ts - now) / DAY);
  if (d <= 0) return "due now";
  return d === 1 ? "in 1 day" : `in ${d} days`;
}

export const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
