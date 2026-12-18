import { Breadcrumb } from "@/components/Breadcrumb";
import { CreateReportContainer } from "@/components/CreateReportContainer";
import { Card, CardContent } from "@/components/ui/card";
import { UnsavedChangesGuard } from "@/components/UnsavedChangesGuard";
import { TodayText } from "@/components/TodayText";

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
      <TodayText className="mt-6 text-muted-foreground" />
      <h1 className="mt-1 text-3xl font-bold tracking-tight">Write today&apos;s report</h1>
      <Card className="mt-8">
        <CardContent>
          <UnsavedChangesGuard>
            <CreateReportContainer forToday />
          </UnsavedChangesGuard>
        </CardContent>
      </Card>
    </>
  );
}
