import type { ReactNode } from "react";
import { AppBar } from "@/components/AppBar";

// The layout of every page under /app: the app bar at the top and a centred column.
// The public pages have the navbar instead (see the (site) layout).
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppBar />
      <main className="mx-auto w-full max-w-2xl px-6 py-10 sm:px-10">
        {children}
      </main>
    </>
  );
}
