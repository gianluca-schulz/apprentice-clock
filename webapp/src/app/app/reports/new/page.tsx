import { Breadcrumb } from "@/components/Breadcrumb";
import { ButtonLink } from "@/components/Button";
import { SelectField } from "@/components/Field";
import { ReportForm } from "@/components/ReportForm";
import { UnsavedChangesGuard } from "@/components/UnsavedChangesGuard";
import { madeUpFreeDays } from "@/lib/made-up-data";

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
      <h1 className="mt-6 text-3xl font-bold">Create report</h1>

      {madeUpFreeDays.length === 0 ? (
        <>
          <p className="mt-4 text-muted">
            Every day of the last 30 days already has a report.
          </p>
          <ButtonLink href="/app/reports" variant="secondary" className="mt-6">
            Back to reports
          </ButtonLink>
        </>
      ) : (
        <div className="mt-8">
          <UnsavedChangesGuard>
            <ReportForm
              topFields={
                <SelectField
                  label="Day"
                  name="date"
                  hint="Only days without a report are listed."
                >
                  {madeUpFreeDays.map((day) => (
                    <option key={day.value} value={day.value}>
                      {day.label}
                    </option>
                  ))}
                </SelectField>
              }
            />
          </UnsavedChangesGuard>
        </div>
      )}
    </>
  );
}
