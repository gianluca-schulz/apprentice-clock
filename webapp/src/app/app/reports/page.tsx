import { Suspense } from "react";
import { ReportsLoader } from "@/components/ReportsLoader";
import { fromDayText } from "@/lib/dates";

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

  return <ReportsLoader from={from} to={to} />;
}

export default function ReportsPage({ searchParams }: PageProps<"/app/reports">) {
  return (
    <Suspense>
      <Reports searchParams={searchParams} />
    </Suspense>
  );
}
