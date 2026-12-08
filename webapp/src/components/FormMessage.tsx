import type { ReactNode } from "react";

// An error for the whole form, for example "Wrong email or password."
// role="alert" makes a screen reader read it out as soon as it appears.
// The text starts with "Error:", so the meaning does not depend on the colour only.
export function FormMessage({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="rounded-xl border-2 border-error px-4 py-3 font-semibold text-error"
    >
      Error: {children}
    </p>
  );
}
