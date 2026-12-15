import Link from "next/link";
import type { MadeUpReport } from "@/lib/made-up-data";

// One row in a list of reports: the date and the title. The whole row is a link to the edit screen.
export function ReportItem({ report }: { report: MadeUpReport }) {
  return (
    <li>
      <Link
        href={`/app/reports/${report.id}`}
        className="block rounded-xl border-2 border-input bg-panel px-4 py-3 hover:border-primary focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus"
      >
        <span className="block text-sm font-semibold text-muted-foreground">{report.date}</span>
        <span className="block">{report.title}</span>
      </Link>
    </li>
  );
}
