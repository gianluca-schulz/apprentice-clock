import { useId } from "react";
import type { ComponentProps } from "react";
import { Field as UiField, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FieldTexts = {
  label: string;
  hint?: string;
  error?: string;
};

// Tells a screen reader which texts belong to the control.
function describedBy(id: string, hint?: string, error?: string) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

// The label, the optional hint above the control and the optional error below it.
// "children" is the input or the text area. A red border is not enough for an error,
// so the error also has text (and the text starts with "Error:").
function FieldShell({
  id,
  label,
  hint,
  error,
  children,
}: FieldTexts & { id: string; children: React.ReactNode }) {
  return (
    <UiField data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id} className="text-base font-semibold">
        {label}
      </FieldLabel>
      {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
      {children}
      {error && (
        <FieldError id={`${id}-error`} className="font-semibold">
          Error: {error}
        </FieldError>
      )}
    </UiField>
  );
}

export function Field({ label, hint, error, ...props }: FieldTexts & ComponentProps<"input">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  ...props
}: FieldTexts & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <Textarea
        id={id}
        rows={5}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        {...props}
      />
    </FieldShell>
  );
}

// A drop-down list with the browser's own select. It is only used until the date pickers replace it.
export function SelectField({
  label,
  hint,
  error,
  className = "",
  children,
  ...props
}: FieldTexts & ComponentProps<"select">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`h-11 w-full rounded-xl border border-input bg-transparent px-4 text-base focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 ${className}`}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}
