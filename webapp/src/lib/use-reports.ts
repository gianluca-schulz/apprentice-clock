"use client";

import { useEffect, useState } from "react";
import { getReports } from "@/lib/api";
import type { Report } from "@/lib/api";

export type ReportsState =
  | { status: "loading" }
  | { status: "ready"; reports: Report[] }
  | { status: "failed" };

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
