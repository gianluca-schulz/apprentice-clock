import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";

// The layout of the public pages (landing page, log in, sign up, status): they all get the navbar.
// The folder name (site) is in brackets, so it is not part of the URL.
// The pages under /app have their own layout with the app bar instead.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
