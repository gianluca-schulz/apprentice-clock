import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Field, TextAreaField } from "@/components/Field";
import { FormMessage } from "@/components/FormMessage";

type ReportFormProps = ComponentProps<"form"> & {
  status?: "idle" | "loading";
  error?: string;
  fieldErrors?: { title?: string; description?: string };
  // Start values, for editing a report that exists already.
  defaultValues?: { title: string; description: string };
  // Extra fields above the title, for example the day to choose when creating a report for a past day.
  topFields?: ReactNode;
  submitLabel?: string;
  loadingLabel?: string;
};

// Only the look of the form for a daily report. It does not send anything.
// The date of the report is not a field: the code that sends the report adds it.
export function ReportForm({
  status = "idle",
  error,
  fieldErrors,
  defaultValues,
  topFields,
  submitLabel = "Save report",
  loadingLabel = "Saving...",
  ...props
}: ReportFormProps) {
  const loading = status === "loading";
  return (
    <form {...props} className="grid gap-6">
      {error && <FormMessage>{error}</FormMessage>}
      {topFields}
      <Field
        label="Title"
        name="title"
        defaultValue={defaultValues?.title}
        error={fieldErrors?.title}
      />
      <TextAreaField
        label="What did you do?"
        name="description"
        hint="A few sentences are enough."
        defaultValue={defaultValues?.description}
        error={fieldErrors?.description}
      />
      <Button type="submit" variant="sun" disabled={loading}>
        {loading ? loadingLabel : submitLabel}
      </Button>
    </form>
  );
}
