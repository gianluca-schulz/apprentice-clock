import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/Field";
import { FormMessage } from "@/components/FormMessage";

type SignInFormProps = ComponentProps<"form"> & {
  status?: "idle" | "loading";
  error?: string;
  fieldErrors?: { email?: string; password?: string };
};

// Only the look of the sign-in form. It does not send anything.
// The page that uses it passes the status and the error texts, and its own onSubmit.
export function SignInForm({
  status = "idle",
  error,
  fieldErrors,
  ...props
}: SignInFormProps) {
  const loading = status === "loading";
  return (
    <form {...props} className="grid gap-6">
      {error && <FormMessage>{error}</FormMessage>}
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        error={fieldErrors?.email}
      />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        error={fieldErrors?.password}
      />
      <Button type="submit" variant="sun" disabled={loading}>
        {loading ? "Logging in..." : "Log in"}
      </Button>
    </form>
  );
}
