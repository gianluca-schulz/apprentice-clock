import type { ReactNode } from "react";

// The layout of the screens before you are logged in (sign-in and sign-up).
// The folder name (auth) is in brackets, so it is not part of the URL: the pages are /login and /signup.
// The navbar comes from the root layout, so it is not repeated here.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12 sm:px-10">
      {children}
    </main>
  );
}
