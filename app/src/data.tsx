import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Overview } from "../shared/api-types.ts";
import { api } from "./api.ts";

interface AppData {
  overview: Overview | null;
  error: string | null;
  refresh: () => Promise<void>;
}

const Ctx = createContext<AppData | null>(null);

/** Holds the overview (topics, progress, stats) so the nav badges and pages stay in sync. */
export function AppDataProvider({ children }: { children: ReactNode }) {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    try {
      setOverview(await api.overview());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, []);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  return <Ctx.Provider value={{ overview, error, refresh }}>{children}</Ctx.Provider>;
}

export function useAppData(): AppData {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppData outside provider");
  return v;
}
