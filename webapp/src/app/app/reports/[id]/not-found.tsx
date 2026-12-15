import { ButtonLink } from "@/components/ButtonLink";

// Shown when the page calls notFound(): there is no report with this id.
export default function ReportNotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Report not found</h1>
      <p className="mt-3 text-muted-foreground">
        This report does not exist, or it was deleted.
      </p>
      <ButtonLink href="/app/reports" variant="outline" className="mt-6">
        Back to reports
      </ButtonLink>
    </>
  );
}
