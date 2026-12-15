import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { FormMessage } from "@/components/FormMessage";
import { Card, CardContent } from "@/components/ui/card";
import { ReportFeed } from "@/components/ReportFeed";
import type { MadeUpReportGroup } from "@/lib/made-up-data";

type ReportListProps = {
  // The reports, newest first, grouped by month.
  groups: MadeUpReportGroup[];
  // The filter form, shown above the list.
  filter?: ReactNode;
  // True if a filter is active. Then an empty list means "nothing matches", not "no reports yet".
  filtered?: boolean;
  // If set, the reports could not be loaded.
  error?: string;
  // Changes when the filter changes. Then the list starts again from the first reports.
  feedKey?: string;
};

// Only the look of the list of all reports. The page gives it the data.
export function ReportList({ groups, filter, filtered = false, error, feedKey }: ReportListProps) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <ButtonLink href="/app/reports/new">Create report</ButtonLink>
      </div>

      {filter && <div className="mt-6">{filter}</div>}

      {error ? (
        <div className="mt-8">
          <FormMessage>{error}</FormMessage>
        </div>
      ) : groups.length === 0 ? (
        <Card className="mt-6">
          <CardContent>
            <p className="text-muted-foreground">
              {filtered
                ? "No reports in this period. Change the filter or clear it."
                : "No reports yet. Write your first one."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <ReportFeed key={feedKey} groups={groups} />
      )}
    </>
  );
}
