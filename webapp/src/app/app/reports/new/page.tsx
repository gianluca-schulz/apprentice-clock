import { ReportForm } from "@/components/ReportForm";
import { madeUpToday } from "@/lib/made-up-data";

export default function NewReportPage() {
  return (
    <>
      <p className="text-muted">{madeUpToday}</p>
      <h1 className="mt-1 text-3xl font-bold">Write today&apos;s report</h1>
      <div className="mt-8">
        <ReportForm />
      </div>
    </>
  );
}
