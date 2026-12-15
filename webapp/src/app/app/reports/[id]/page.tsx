import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { DeleteReport } from "@/components/DeleteReport";
import { ReportForm } from "@/components/ReportForm";
import { Card, CardContent } from "@/components/ui/card";
import { UnsavedChangesGuard } from "@/components/UnsavedChangesGuard";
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
      <Breadcrumb
        items={[{ label: "Reports", href: "/app/reports" }, { label: "Edit report" }]}
      />
      <p className="mt-6 text-muted-foreground">{report.date}</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">Edit report</h1>
      <Card className="mt-8">
        <CardContent>
          <UnsavedChangesGuard>
            <ReportForm
              defaultValues={{ title: report.title, description: report.description }}
              submitLabel="Save changes"
            />
          </UnsavedChangesGuard>
        </CardContent>
      </Card>
      <div className="mt-6">
        <DeleteReport />
      </div>
    </>
  );
}
