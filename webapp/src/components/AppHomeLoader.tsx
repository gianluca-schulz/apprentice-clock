"use client";

import { AppHome } from "@/components/AppHome";
import { PageSkeleton } from "@/components/PageSkeleton";
import { toDayText } from "@/lib/dates";
import { todayText } from "@/lib/reports";
import { useReports } from "@/lib/use-reports";

export function AppHomeLoader() {
  const state = useReports();

  if (state.status === "loading") {
    return <PageSkeleton />;
  }

  const today = new Date();
  if (state.status === "failed") {
    return (
      <AppHome
        dateText={todayText(today)}
        todayTitle={null}
        reports={[]}
        error="Could not load your reports. Try again later."
      />
    );
  }

  const todaysReport = state.reports.find((report) => report.date === toDayText(today));
  return (
    <AppHome
      dateText={todayText(today)}
      todayTitle={todaysReport ? todaysReport.title || "Untitled report" : null}
      reports={state.reports.slice(0, 3)}
    />
  );
}
