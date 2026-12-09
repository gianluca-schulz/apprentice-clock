import type { ReactNode } from "react";
import { AppNav } from "@/components/AppNav";

// The layout of every page under /app: the navigation of the app and a centred column.
// The navbar at the very top comes from the root layout.
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppNav />
      <main className="mx-auto w-full max-w-2xl px-6 py-10 sm:px-10">
        {children}
      </main>
    </>
  );
}
