"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { ReportForm } from "@/components/ReportForm";
import { ApiError, updateReport } from "@/lib/api";

export function EditReportContainer({
  reportId,
  defaultValues,
}: {
  reportId: string;
  defaultValues: { title: string; description: string };
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState<string | undefined>(undefined);
  const [fieldErrors, setFieldErrors] = useState<{ title?: string }>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(undefined);
    setFieldErrors({});
    const formData = new FormData(event.currentTarget);
    const title = formData.get("title");
    const description = formData.get("description");
    if (typeof title !== "string" || typeof description !== "string") {
      return;
    }
    if (title.trim().length === 0) {
      setFieldErrors({ title: "Give the report a title." });
      return;
    }
    setStatus("loading");
    try {
      await updateReport(reportId, title, description);
      router.push("/app/reports");
      setStatus("idle");
    } catch (problem) {
      if (problem instanceof ApiError && problem.status === 404) {
        setError("This report does not exist any more.");
      } else if (problem instanceof ApiError) {
        setError("The site had a problem. Try again later.");
      } else if (problem instanceof z.ZodError) {
        setError("Your changes could not be saved. Check the title and the description.");
      } else {
        setError("Can't reach the Website.");
      }
      setStatus("idle");
    }
  }

  return (
    <ReportForm
      status={status}
      error={error}
      fieldErrors={fieldErrors}
      defaultValues={defaultValues}
      submitLabel="Save changes"
      onSubmit={handleSubmit}
    />
  );
}
