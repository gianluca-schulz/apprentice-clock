import { Breadcrumb } from "@/components/Breadcrumb";
import { ButtonLink } from "@/components/ButtonLink";
import { DatePicker } from "@/components/DatePicker";
import { ReportForm } from "@/components/ReportForm";
import { Card, CardContent } from "@/components/ui/card";
import { UnsavedChangesGuard } from "@/components/UnsavedChangesGuard";
import {
  madeUpCreatableDays,
  madeUpFreeDays,
  madeUpReportedDays,
} from "@/lib/made-up-data";

// Create report: write a report for a day in the past that has no report yet.
// Today's report is a separate screen (/app/reports/today).
export default function CreateReportPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Reports", href: "/app/reports" },
          { label: "Create report" },
        ]}
      />
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Create report</h1>

      {madeUpFreeDays.length === 0 ? (
        <>
          <p className="mt-4 text-muted-foreground">
            Every day of the last 30 days already has a report.
          </p>
          <ButtonLink href="/app/reports" variant="outline" className="mt-6">
            Back to reports
          </ButtonLink>
        </>
      ) : (
        <Card className="mt-8">
          <CardContent>
          <UnsavedChangesGuard>
            <ReportForm
              topFields={
                <DatePicker
                  name="date"
                  label="Day"
                  hint="Days that already have a report are greyed out."
                  required
                  defaultValue={madeUpFreeDays[0]}
                  minDay={madeUpCreatableDays.first}
                  maxDay={madeUpCreatableDays.last}
                  disabledDays={madeUpReportedDays}
                />
              }
            />
          </UnsavedChangesGuard>
          </CardContent>
        </Card>
      )}
    </>
  );
}
