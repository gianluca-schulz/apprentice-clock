import type { ComponentProps } from "react";
import { Button } from "@/components/Button";
import { Field, TextAreaField } from "@/components/Field";
import { FormMessage } from "@/components/FormMessage";

type ReportFormProps = ComponentProps<"form"> & {
  status?: "idle" | "loading";
  error?: string;
  fieldErrors?: { title?: string; description?: string };
};

// Only the look of the form for a daily report. It does not send anything.
// The date of the report is not a field: the code that sends the report adds it.
export function ReportForm({
  status = "idle",
  error,
  fieldErrors,
  ...props
}: ReportFormProps) {
  const loading = status === "loading";
  return (
    <form {...props} className="grid gap-6">
      {error && <FormMessage>{error}</FormMessage>}
      <Field label="Title" name="title" error={fieldErrors?.title} />
      <TextAreaField
        label="What did you do today?"
        name="description"
        hint="A few sentences are enough."
        error={fieldErrors?.description}
      />
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save report"}
      </Button>
    </form>
  );
}
