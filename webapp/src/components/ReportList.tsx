import { ButtonLink } from "@/components/Button";
import { FormMessage } from "@/components/FormMessage";
import { ReportItem } from "@/components/ReportItem";
import type { MadeUpReport } from "@/lib/made-up-data";

type ReportListProps = {
  // The reports, newest first, grouped by month.
  groups: { month: string; reports: MadeUpReport[] }[];
  // If set, the reports could not be loaded.
  error?: string;
};

// Only the look of the list of all reports. The page gives it the data.
export function ReportList({ groups, error }: ReportListProps) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Reports</h1>
        <ButtonLink href="/app/reports/new">Write today&apos;s report</ButtonLink>
      </div>

      {error ? (
        <div className="mt-8">
          <FormMessage>{error}</FormMessage>
        </div>
      ) : groups.length === 0 ? (
        <p className="mt-8 text-muted">No reports yet. Write your first one.</p>
      ) : (
        groups.map((group) => (
          <section key={group.month} className="mt-8">
            <h2 className="text-xl font-bold">{group.month}</h2>
            <ul className="mt-4 grid gap-3">
              {group.reports.map((report) => (
                <ReportItem key={report.id} report={report} />
              ))}
            </ul>
          </section>
        ))
      )}
    </>
  );
}
