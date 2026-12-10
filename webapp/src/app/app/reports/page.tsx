import { ReportList } from "@/components/ReportList";
import { madeUpReportGroups } from "@/lib/made-up-data";

export default function ReportsPage() {
  return <ReportList groups={madeUpReportGroups} />;
}
