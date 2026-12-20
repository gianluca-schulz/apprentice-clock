import { Suspense } from "react";
import type { ReactNode } from "react";
import { AppBar } from "@/components/AppBar";
import { AuthGuard } from "@/components/AuthGuard";

// The layout of every page under /app: the app bar at the top and a centred column.
// The public pages have the navbar instead (see the (site) layout).
// AppBar reads the current URL. For a page like /app/reports/[id], the URL is only known when
// someone visits, so Next.js needs a Suspense around it: the grey bar shows until it is ready.
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense
        fallback={
          <div className="px-4 pt-4 sm:px-6">
            <div className="mx-auto h-14 max-w-3xl rounded-xl bg-card ring-1 ring-foreground/10" />
          </div>
        }
      >
        <AppBar />
      </Suspense>
      <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <AuthGuard>{children}</AuthGuard>
      </main>
    </>
  );
}
