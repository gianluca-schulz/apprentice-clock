import type { ReactNode } from "react";
import { CircleAlertIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// An error for the whole form, for example "Wrong email or password."
// The shadcn Alert has role="alert", so a screen reader reads it out as soon as it appears.
// The text starts with "Error:" and has an icon, so the meaning does not depend on the colour only.
export function FormMessage({ children }: { children: ReactNode }) {
  return (
    <Alert variant="destructive" className="border-destructive px-4 py-3">
      <CircleAlertIcon aria-hidden="true" />
      <AlertDescription className="font-semibold text-destructive">
        Error: {children}
      </AlertDescription>
    </Alert>
  );
}
