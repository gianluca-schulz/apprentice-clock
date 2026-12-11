import { madeUpReports } from "@/lib/made-up-data";

// Placeholder: the real list of all reports (with links to edit) is built in the next step.
export default function ReportsPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Reports</h1>
      {madeUpReports.length === 0 ? (
        <p className="mt-4 text-muted">No reports yet. Write your first one.</p>
      ) : (
        <ul className="mt-6 grid gap-3">
          {madeUpReports.map((report) => (
            <li
              key={report.id}
              className="rounded-xl border-2 border-border bg-panel px-4 py-3"
            >
              <p className="text-sm font-semibold text-muted">{report.date}</p>
              <p>{report.title}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
