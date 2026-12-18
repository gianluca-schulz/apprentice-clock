"use client";

import { AppHome } from "@/components/AppHome";
import { PageSkeleton } from "@/components/PageSkeleton";
import { toDayText } from "@/lib/dates";
import { todayText } from "@/lib/reports";
import { useReports } from "@/lib/use-reports";

// Loads the reports and gives them to the look of the app home.
// It is a client component, because the reports are loaded in the browser (see use-reports.ts).
export function AppHomeLoader() {
  const state = useReports();

  if (state.status === "loading") {
    return <PageSkeleton />;
  }

  // The date is only worked out here, after loading, so the server and the browser never disagree about it.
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
