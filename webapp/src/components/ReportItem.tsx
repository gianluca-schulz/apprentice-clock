import type { MadeUpReport } from "@/lib/made-up-data";

// One row in a list of reports: the date and the title.
export function ReportItem({ report }: { report: MadeUpReport }) {
  return (
    <li className="rounded-xl border-2 border-border bg-panel px-4 py-3">
      <p className="text-sm font-semibold text-muted">{report.date}</p>
      <p>{report.title}</p>
    </li>
  );
}
