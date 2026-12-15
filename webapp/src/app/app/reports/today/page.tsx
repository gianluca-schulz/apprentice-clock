import { Breadcrumb } from "@/components/Breadcrumb";
import { ReportForm } from "@/components/ReportForm";
import { Card, CardContent } from "@/components/ui/card";
import { UnsavedChangesGuard } from "@/components/UnsavedChangesGuard";
import { madeUpToday } from "@/lib/made-up-data";

// Write today's report: only today, there is no day to choose.
// Writing a report for an earlier day is the screen "Create report" (/app/reports/new).
export default function TodayReportPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Reports", href: "/app/reports" },
          { label: "Today's report" },
        ]}
      />
      <p className="mt-6 text-muted-foreground">{madeUpToday}</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">Write today&apos;s report</h1>
      <Card className="mt-8">
        <CardContent>
          <UnsavedChangesGuard>
            <ReportForm />
          </UnsavedChangesGuard>
        </CardContent>
      </Card>
    </>
  );
}
