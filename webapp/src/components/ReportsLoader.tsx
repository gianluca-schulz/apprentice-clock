"use client";

import { PageSkeleton } from "@/components/PageSkeleton";
import { ReportFilter } from "@/components/ReportFilter";
import { ReportList } from "@/components/ReportList";
import { groupByMonth } from "@/lib/reports";
import { useReports } from "@/lib/use-reports";

const PAGE_SIZE = 10;

export function ReportsLoader({ from, to }: { from?: string; to?: string }) {
  return <ReportsView key={`${from}-${to}`} from={from} to={to} />;
}

function ReportsView({ from, to }: { from?: string; to?: string }) {
  const { state, loadMore } = useReports({ from, to, limit: PAGE_SIZE });

  if (state.status === "loading") {
    return <PageSkeleton />;
  }

  const filter = <ReportFilter from={from} to={to} />;
  if (state.status === "failed") {
    return <ReportList groups={[]} filter={filter} error="Could not load your reports. Try again later." />;
  }

  return (
    <ReportList
      groups={groupByMonth(state.reports)}
      filter={filter}
      filtered={Boolean(from || to)}
      hasMore={state.nextCursor !== null}
      loadingMore={state.loadingMore}
      moreFailed={state.moreFailed}
      onLoadMore={loadMore}
    />
  );
}
