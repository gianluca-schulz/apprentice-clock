"use client";
import { useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { ReportForm } from "@/components/ReportForm";
import { addReport, ApiError } from "@/lib/api";
import { toDayText } from "@/lib/dates";

export function CreateReportContainer({
  forToday = false,
  topFields,
}: {
  forToday?: boolean;
  topFields?: ReactNode;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState<string | undefined>(undefined);
  const [fieldErrors, setFieldErrors] = useState<{ title?: string }>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(undefined);
    setFieldErrors({});
    const form = event.currentTarget;
    const formData = new FormData(form);
    const date = forToday ? toDayText(new Date()) : formData.get("date");
    const title = formData.get("title");
    const description = formData.get("description");
    if (typeof date !== "string" || typeof title !== "string" || typeof description !== "string") {
      return;
    }
    if (title.trim().length === 0) {
      setFieldErrors({ title: "Give the report a title." });
      return;
    }
    setStatus("loading");
    try {
      await addReport(date, title, description);
      form.reset();
      setStatus("idle");
      router.push("/app/reports");
    } catch (problem) {
      if (problem instanceof ApiError && problem.status === 409) {
        setError("There is a report for this day already.");
      } else if (problem instanceof ApiError && problem.status === 422) {
        setError("Some of your data is not valid. Check the fields and try again.");
      } else if (problem instanceof ApiError) {
        setError("The site had a problem. Try again later.");
      } else if (problem instanceof z.ZodError) {
        setError("Pick a real day and try again.");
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
      topFields={topFields}
      onSubmit={handleSubmit}
    />
  );
}
