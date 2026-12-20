"use client";

import { AppHome } from "@/components/AppHome";
import { PageSkeleton } from "@/components/PageSkeleton";
import { toDayText } from "@/lib/dates";
import { todayText } from "@/lib/reports";
import { useReports } from "@/lib/use-reports";

export function AppHomeLoader() {
  const today = new Date();
  const day = toDayText(today);
  const { state: latest } = useReports({ limit: 3 });
  const { state: todays } = useReports({ from: day, to: day, limit: 1 });

  if (latest.status === "loading" || todays.status === "loading") {
    return <PageSkeleton />;
  }

  if (latest.status === "failed" || todays.status === "failed") {
    return (
      <AppHome
        dateText={todayText(today)}
        todayTitle={null}
        reports={[]}
        error="Could not load your reports. Try again later."
      />
    );
  }

  const todaysReport = todays.reports[0];
  return (
    <AppHome
      dateText={todayText(today)}
      todayTitle={todaysReport ? todaysReport.title || "Untitled report" : null}
      reports={latest.reports}
    />
  );
}
