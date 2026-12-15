import { useId } from "react";
import type { ComponentProps, ReactNode } from "react";

// Looks of the input and the text area. A red border is not enough for an error,
// so the error also has text (and the text starts with "Error:").
function controlStyles(hasError: boolean) {
  return (
    "w-full rounded-xl border-2 bg-panel px-4 py-3 text-text placeholder:text-muted-foreground " +
    "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus " +
    (hasError ? "border-error" : "border-input")
  );
}

type FieldTexts = {
  label: string;
  hint?: string;
  error?: string;
};

// The label, the optional hint above the control and the optional error below it.
// "children" is the input or the text area.
function FieldShell({
  id,
  label,
  hint,
  error,
  children,
}: FieldTexts & { id: string; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-error">
          Error: {error}
        </p>
      )}
    </div>
  );
}

// Tells a screen reader which texts belong to the control.
function describedBy(id: string, hint?: string, error?: string) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export function Field({
  label,
  hint,
  error,
  className = "",
  ...props
}: FieldTexts & ComponentProps<"input">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${controlStyles(Boolean(error))} ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  className = "",
  ...props
}: FieldTexts & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <textarea
        id={id}
        rows={5}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${controlStyles(Boolean(error))} ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

// A drop-down list. The options (<option>) are the children.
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
        className={`${controlStyles(Boolean(error))} ${className}`}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}
