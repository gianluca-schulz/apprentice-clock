"use client";

import { PageSkeleton } from "@/components/PageSkeleton";
import { ReportFilter } from "@/components/ReportFilter";
import { ReportList } from "@/components/ReportList";
import { filterByDays, groupByMonth } from "@/lib/reports";
import { useReports } from "@/lib/use-reports";

export function ReportsLoader({ from, to }: { from?: string; to?: string }) {
  const state = useReports();

  if (state.status === "loading") {
    return <PageSkeleton />;
  }

  const filter = <ReportFilter from={from} to={to} />;
  if (state.status === "failed") {
    return <ReportList groups={[]} filter={filter} error="Could not load your reports. Try again later." />;
  }

  return (
    <ReportList
      feedKey={`${from}-${to}`}
      groups={groupByMonth(filterByDays(state.reports, from, to))}
      filter={filter}
      filtered={Boolean(from || to)}
    />
  );
}
