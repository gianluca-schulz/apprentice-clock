import { Suspense } from "react";
import type { ReactNode } from "react";
import { AppBar } from "@/components/AppBar";

// The layout of every page under /app: the app bar at the top and a centred column.
// The public pages have the navbar instead (see the (site) layout).
// AppBar reads the current URL. For a page like /app/reports/[id], the URL is only known when
// someone visits, so Next.js needs a Suspense around it: the grey bar shows until it is ready.
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-14 bg-band" />}>
        <AppBar />
      </Suspense>
      <main className="mx-auto w-full max-w-2xl px-6 py-10 sm:px-10">
        {children}
      </main>
    </>
  );
}
