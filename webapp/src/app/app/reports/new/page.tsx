import { CreateReportLoader } from "@/components/CreateReportLoader";

// Create report: write a report for a day in the past that has no report yet.
// The taken days are loaded in the browser (see CreateReportLoader).
export default function CreateReportPage() {
  return <CreateReportLoader />;
}
