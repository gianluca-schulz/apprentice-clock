"use client";

import { useEffect, useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { DeleteReportContainer } from "@/components/DeleteReportContainer";
import { FormMessage } from "@/components/FormMessage";
import { PageSkeleton } from "@/components/PageSkeleton";
import { EditReportContainer } from "@/components/EditReportContainer";
import { ReportNotFound } from "@/components/ReportNotFound";
import { Card, CardContent } from "@/components/ui/card";
import { UnsavedChangesGuard } from "@/components/UnsavedChangesGuard";
import { ApiError, getReport } from "@/lib/api";
import type { Report } from "@/lib/api";
import { formatDay } from "@/lib/dates";

type State =
  | { status: "loading" }
  | { status: "ready"; report: Report }
  | { status: "not-found" }
  | { status: "failed" };

// Loads one report and shows the edit screen for it. The same pattern as use-reports.ts,
// with one more case: the API answers 404 if the report does not exist (or is not yours).
export function EditReportLoader({ id }: { id: string }) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    async function load() {
      try {
        const report = await getReport(id);
        setState({ status: "ready", report });
      } catch (problem) {
        if (problem instanceof ApiError && problem.status === 404) {
          setState({ status: "not-found" });
        } else {
          setState({ status: "failed" });
        }
      }
    }
    load();
  }, [id]);

  if (state.status === "loading") {
    return <PageSkeleton />;
  }
  if (state.status === "not-found") {
    return <ReportNotFound />;
  }

  const breadcrumb = (
    <Breadcrumb items={[{ label: "Reports", href: "/app/reports" }, { label: "Edit report" }]} />
  );
  if (state.status === "failed") {
    return (
      <>
        {breadcrumb}
        <div className="mt-6">
          <FormMessage>Could not load this report. Try again later.</FormMessage>
        </div>
      </>
    );
  }

  const report = state.report;
  return (
    <>
      {breadcrumb}
      <p className="mt-6 text-muted-foreground">{formatDay(report.date)}</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">Edit report</h1>
      <Card className="mt-8">
        <CardContent>
          <UnsavedChangesGuard>
            <EditReportContainer
              reportId={report.id}
              defaultValues={{ title: report.title, description: report.description }}
            />
          </UnsavedChangesGuard>
        </CardContent>
      </Card>
      <div className="mt-6">
        <DeleteReportContainer reportId={report.id} />
      </div>
    </>
  );
}
