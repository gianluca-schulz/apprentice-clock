import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/Field";
import { FormMessage } from "@/components/FormMessage";

type SignUpFormProps = ComponentProps<"form"> & {
  status?: "idle" | "loading";
  error?: string;
  fieldErrors?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
  };
};

// Only the look of the sign-up form. It does not send anything.
// The fields are the ones the backend asks for: first name, last name, email, password.
export function SignUpForm({
  status = "idle",
  error,
  fieldErrors,
  ...props
}: SignUpFormProps) {
  const loading = status === "loading";
  return (
    <form {...props} className="grid gap-6">
      {error && <FormMessage>{error}</FormMessage>}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="First name"
          name="firstName"
          autoComplete="given-name"
          error={fieldErrors?.firstName}
        />
        <Field
          label="Last name"
          name="lastName"
          autoComplete="family-name"
          error={fieldErrors?.lastName}
        />
      </div>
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
        autoComplete="new-password"
        hint="8 to 32 characters."
        error={fieldErrors?.password}
      />
      <Button type="submit" variant="sun" disabled={loading}>
        {loading ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
