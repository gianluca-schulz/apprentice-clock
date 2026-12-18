"use client";

import { useEffect, useState } from "react";
import { getReports } from "@/lib/api";
import type { Report } from "@/lib/api";

export type ReportsState =
  | { status: "loading" }
  | { status: "ready"; reports: Report[] }
  | { status: "failed" };

// Loads all reports of the signed-in user, in the browser (the token lives in localStorage,
// so the server cannot ask for them). The app home, the list and the create screen use it.
// It is the same pattern as Greeting and AuthGuard: state, then an effect with an inner async function.
// Next.js keeps visited pages in memory, and starts the effect again when a page is shown again,
// so the list is loaded fresh after a report was written.
export function useReports(): ReportsState {
  const [state, setState] = useState<ReportsState>({ status: "loading" });

  useEffect(() => {
    async function load() {
      try {
        const reports = await getReports();
        setState({ status: "ready", reports });
      } catch {
        setState({ status: "failed" });
      }
    }
    load();
  }, []);

  return state;
}
