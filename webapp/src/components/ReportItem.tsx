import Link from "next/link";
import type { Report } from "@/lib/api";
import { reportDateText } from "@/lib/reports";

// One row in a list of reports: the title and the date. The whole row is a link to the edit screen.
export function ReportItem({ report }: { report: Report }) {
  return (
    <li>
      <Link
        href={`/app/reports/${report.id}`}
        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-md border bg-secondary px-4 py-3 transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <span className="font-semibold">{report.title}</span>
        <span className="text-sm text-muted-foreground">{reportDateText(report.date)}</span>
      </Link>
    </li>
  );
}
