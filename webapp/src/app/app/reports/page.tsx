import { Suspense } from "react";
import { ReportFilter } from "@/components/ReportFilter";
import { ReportList } from "@/components/ReportList";
import { fromDayText } from "@/lib/dates";
import { groupByMonth, madeUpAllReports, reportDay } from "@/lib/made-up-data";

// Takes a day like "2026-11-30" from the URL. Anything that is not a real day means "no filter".
function toDay(value: string | string[] | undefined) {
  return typeof value === "string" && fromDayText(value) ? value : undefined;
}

// The page reads the filter from the URL (searchParams). That is only known when someone visits,
// so the part that reads it sits in its own component inside a Suspense.
async function Reports({
  searchParams,
}: {
  searchParams: PageProps<"/app/reports">["searchParams"];
}) {
  const params = await searchParams;
  const from = toDay(params.from);
  const to = toDay(params.to);

  // Made-up filtering. The real filtering is done by the backend later.
  // Days are text like "2026-11-30", so comparing them as text works.
  const reports = madeUpAllReports.filter((report) => {
    const day = reportDay(report);
    return (!from || day >= from) && (!to || day <= to);
  });

  return (
    <ReportList
      feedKey={`${from}-${to}`}
      groups={groupByMonth(reports)}
      filter={<ReportFilter from={from} to={to} />}
      filtered={Boolean(from || to)}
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
