import { ButtonLink } from "@/components/ButtonLink";
import { FormMessage } from "@/components/FormMessage";
import { Greeting } from "@/components/Greeting";
import { ReportItem } from "@/components/ReportItem";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
    <div className="grid gap-6">
      <div>
        {/* The greeting is a client component: it asks the API for the name in the browser. */}
        <div className="mb-1 text-lg font-semibold">
          <Greeting />
        </div>
        <p className="text-muted-foreground">{dateText}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">Today</h1>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Today&apos;s report</h2>
            {/* The text says the same as the colour, so the meaning does not depend on the colour only. */}
            <Badge variant={todayTitle ? "secondary" : "outline"} className="h-6 px-3 text-sm">
              {todayTitle ? "Written" : "Not written yet"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid justify-items-start gap-4">
          {todayTitle ? (
            <p>You wrote: {todayTitle}</p>
          ) : (
            <>
              <p className="text-muted-foreground">You haven&apos;t written today&apos;s report yet.</p>
              {/* The main action sits in the card, and is hidden once today's report is written. */}
              <ButtonLink href="/app/reports/today">Write today&apos;s report</ButtonLink>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold">Latest reports</h2>
        </CardHeader>
        <CardContent>
          {error ? (
            <FormMessage>{error}</FormMessage>
          ) : reports.length === 0 ? (
            <p className="text-muted-foreground">No reports yet. Write your first one.</p>
          ) : (
            <ul className="grid gap-2">
              {reports.map((report) => (
                <ReportItem key={report.id} report={report} />
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
