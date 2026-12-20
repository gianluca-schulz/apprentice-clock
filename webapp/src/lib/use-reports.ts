"use client";

import { useEffect, useRef, useState } from "react";
import { getReports } from "@/lib/api";
import type { Report } from "@/lib/api";

export type ReportFilters = { from?: string; to?: string; limit?: number };

export type ReportsState =
  | { status: "loading" }
  | { status: "failed" }
  | {
      status: "ready";
      reports: Report[];
      nextCursor: string | null;
      loadingMore: boolean;
      moreFailed: boolean;
    };

export function useReports({ from, to, limit }: ReportFilters = {}) {
  const [state, setState] = useState<ReportsState>({ status: "loading" });
  const busy = useRef(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const page = await getReports({ from, to, limit });
        if (ignore) return;
        setState({
          status: "ready",
          reports: page.items,
          nextCursor: page.next_cursor,
          loadingMore: false,
          moreFailed: false,
        });
      } catch {
        if (!ignore) setState({ status: "failed" });
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [from, to, limit]);

  async function loadMore() {
    if (state.status !== "ready" || state.nextCursor === null || busy.current) return;
    busy.current = true;
    const cursor = state.nextCursor;
    setState({ ...state, loadingMore: true, moreFailed: false });
    try {
      const page = await getReports({ from, to, cursor, limit });
      setState((current) =>
        current.status === "ready"
          ? {
              ...current,
              reports: [...current.reports, ...page.items],
              nextCursor: page.next_cursor,
              loadingMore: false,
            }
          : current,
      );
    } catch {
      setState((current) =>
        current.status === "ready" ? { ...current, loadingMore: false, moreFailed: true } : current,
      );
    } finally {
      busy.current = false;
    }
  }

  return { state, loadMore };
}
