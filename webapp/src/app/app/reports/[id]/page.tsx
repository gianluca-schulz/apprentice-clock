import { EditReportLoader } from "@/components/EditReportLoader";

// [id] in the folder name is a dynamic segment: for /app/reports/3 the id is "3".
// In this version of Next.js, params is a Promise, so we wait for it with await.
// The report itself is loaded in the browser (see EditReportLoader).
export default async function EditReportPage({
  params,
}: PageProps<"/app/reports/[id]">) {
  const { id } = await params;
  return <EditReportLoader id={id} />;
}
