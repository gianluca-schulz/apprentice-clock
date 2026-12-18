"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { DeleteReport } from "@/components/DeleteReport";
import { deleteReport, ApiError } from "@/lib/api";

export function DeleteReportContainer({ reportId }: { reportId: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState<string | undefined>(undefined);

  async function handleDelete() {
    setError(undefined);
    setStatus("loading");
    try {
      await deleteReport(reportId);
      router.push("/app/reports");
      setStatus("idle");
    } catch (problem) {
      if (problem instanceof ApiError && problem.status === 404) {
        setError("This report does not exist any more.");
      } else if (problem instanceof ApiError) {
        setError("The site had a problem. Try again later.");
      } else {
        setError("Can't reach the Website.");
      }
      setStatus("idle");
    }
  }

  return <DeleteReport status={status} error={error} onDelete={handleDelete} />;
}
