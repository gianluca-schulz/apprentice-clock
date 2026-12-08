import type { ReactNode } from "react";
import { AppBand } from "@/components/AppBand";

// The layout of the screens before you are logged in (sign-in and sign-up).
// The folder name (auth) is in brackets, so it is not part of the URL: the pages are /login and /signup.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppBand link={null} />
      <main className="mx-auto w-full max-w-2xl px-6 py-12 sm:px-10">
        {children}
      </main>
    </>
  );
}
