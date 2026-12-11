import { Suspense } from "react";
import { ReportFilter } from "@/components/ReportFilter";
import { ReportList } from "@/components/ReportList";
import { groupByMonth, madeUpAllReports, madeUpYears } from "@/lib/made-up-data";

// Turns "2026" or "11" from the URL into a number. Anything else means "no filter".
function toNumber(value: string | string[] | undefined) {
  const number = typeof value === "string" ? Number(value) : NaN;
  return Number.isInteger(number) && number > 0 ? number : undefined;
}

// The page reads the filter from the URL (searchParams). That is only known when someone visits,
// so the part that reads it sits in its own component inside a Suspense.
async function Reports({
  searchParams,
}: {
  searchParams: PageProps<"/app/reports">["searchParams"];
}) {
  const params = await searchParams;
  const year = toNumber(params.year);
  const month = toNumber(params.month);

  // Made-up filtering. The real filtering is done by the backend later.
  const reports = madeUpAllReports.filter(
    (report) =>
      (!year || report.year === year) && (!month || report.month === month),
  );

  return (
    <ReportList
      key={`${year}-${month}`}
      groups={groupByMonth(reports)}
      filter={<ReportFilter years={madeUpYears} year={year} month={month} />}
      filtered={Boolean(year || month)}
    />
  );
}

export default function ReportsPage({ searchParams }: PageProps<"/app/reports">) {
  return (
    <Suspense>
      <Reports searchParams={searchParams} />
    </Suspense>
  );
}
