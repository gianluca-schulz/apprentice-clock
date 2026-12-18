"use client";

import { Breadcrumb } from "@/components/Breadcrumb";
import { ButtonLink } from "@/components/ButtonLink";
import { DatePicker } from "@/components/DatePicker";
import { FormMessage } from "@/components/FormMessage";
import { PageSkeleton } from "@/components/PageSkeleton";
import { CreateReportContainer } from "@/components/CreateReportContainer";
import { Card, CardContent } from "@/components/ui/card";
import { UnsavedChangesGuard } from "@/components/UnsavedChangesGuard";
import { creatableDays, freeDays } from "@/lib/reports";
import { useReports } from "@/lib/use-reports";

// Create report: write a report for a day in the past that has no report yet.
// The taken days come from the API, so the calendar can grey them out.
// Today's report is a separate screen (/app/reports/today).
export function CreateReportLoader() {
  const state = useReports();

  const breadcrumb = (
    <Breadcrumb
      items={[{ label: "Reports", href: "/app/reports" }, { label: "Create report" }]}
    />
  );

  if (state.status === "loading") {
    return (
      <>
        {breadcrumb}
        <div className="mt-6">
          <PageSkeleton />
        </div>
      </>
    );
  }

  return (
    <>
      {breadcrumb}
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Create report</h1>
      {state.status === "failed" ? (
        <div className="mt-6">
          <FormMessage>Could not load your reports. Try again later.</FormMessage>
        </div>
      ) : (
        <CreateForm reportedDays={state.reports.map((report) => report.date)} />
      )}
    </>
  );
}

function CreateForm({ reportedDays }: { reportedDays: string[] }) {
  // The date is worked out here, after loading, so the server and the browser never disagree about it.
  const today = new Date();
  const range = creatableDays(today);
  const free = freeDays(reportedDays, today);

  if (free.length === 0) {
    return (
      <>
        <p className="mt-4 text-muted-foreground">
          Every day of the last 30 days already has a report.
        </p>
        <ButtonLink href="/app/reports" variant="outline" className="mt-6">
          Back to reports
        </ButtonLink>
      </>
    );
  }

  return (
    <Card className="mt-8">
      <CardContent>
        <UnsavedChangesGuard>
          <CreateReportContainer
            topFields={
              <DatePicker
                name="date"
                label="Day"
                hint="Days that already have a report are greyed out."
                required
                defaultValue={free[0]}
                minDay={range.first}
                maxDay={range.last}
                disabledDays={reportedDays}
              />
            }
          />
        </UnsavedChangesGuard>
      </CardContent>
    </Card>
  );
}
