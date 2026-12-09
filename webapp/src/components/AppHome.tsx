import { ButtonLink } from "@/components/Button";
import { FormMessage } from "@/components/FormMessage";
import type { MadeUpReport } from "@/lib/made-up-data";

type AppHomeProps = {
  dateText: string;
  // The title of today's report, or null if it is not written yet.
  todayTitle: string | null;
  reports: MadeUpReport[];
  // If set, the reports could not be loaded.
  error?: string;
};

// Only the look of the app home. The page gives it the data.
export function AppHome({ dateText, todayTitle, reports, error }: AppHomeProps) {
  return (
    <>
      <p className="text-muted">{dateText}</p>
      <h1 className="mt-1 text-3xl font-bold">Today</h1>

      <section className="mt-6 rounded-xl border-2 border-border bg-panel p-6">
        <h2 className="text-xl font-bold">Today&apos;s report</h2>
        {todayTitle ? (
          <p className="mt-2">You wrote: {todayTitle}</p>
        ) : (
          <>
            <p className="mt-2 text-muted">
              You haven&apos;t written today&apos;s report yet.
            </p>
            <ButtonLink href="/app/reports/new" className="mt-4">
              Write today&apos;s report
            </ButtonLink>
          </>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">Latest reports</h2>
        {error ? (
          <div className="mt-4">
            <FormMessage>{error}</FormMessage>
          </div>
        ) : reports.length === 0 ? (
          <p className="mt-3 text-muted">No reports yet. Write your first one.</p>
        ) : (
          <ul className="mt-4 grid gap-3">
            {reports.map((report) => (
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
      </section>
    </>
  );
}
