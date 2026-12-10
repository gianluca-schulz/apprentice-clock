import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteReport } from "@/components/DeleteReport";
import { ReportForm } from "@/components/ReportForm";
import { getMadeUpReport } from "@/lib/made-up-data";

// [id] in the folder name is a dynamic segment: for /app/reports/3 the id is "3".
// In this version of Next.js, params is a Promise, so we wait for it with await.
export default async function EditReportPage({
  params,
}: PageProps<"/app/reports/[id]">) {
  const { id } = await params;
  const report = getMadeUpReport(id);
  if (!report) notFound();

  return (
    <>
      <Link
        href="/app/reports"
        className="inline-block rounded-lg text-muted underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus"
      >
        Back to reports
      </Link>
      <p className="mt-6 text-muted">{report.date}</p>
      <h1 className="mt-1 text-3xl font-bold">Edit report</h1>
      <div className="mt-8">
        <ReportForm
          defaultValues={{ title: report.title, description: report.description }}
          submitLabel="Save changes"
        />
      </div>
      <div className="mt-12 border-t-2 border-line pt-8">
        <DeleteReport />
      </div>
    </>
  );
}
