"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";

// The app bar: the bar at the top of every page under /app. It replaces the navbar there,
// so there is only ever one bar on a screen.
// It is a client component, because it needs the current URL (usePathname) to mark the current page
// and the router to leave the app (useRouter).
export function AppBar() {
  const pathname = usePathname();
  const router = useRouter();

  // TODO (Gianluca): write the sign-out here. Two steps, in this order:
  // remove the token from localStorage, then send the user to /login.
  function handleSignOut() {
    localStorage.removeItem("token");
    router.replace("/login");
  }

  // Home is only current on /app itself. Reports is current on /app/reports and every page below it.
  const links = [
    { href: "/app", label: "Home", current: pathname === "/app" },
    {
      href: "/app/reports",
      label: "Reports",
      current: pathname.startsWith("/app/reports"),
    },
  ];

  const accountCurrent = pathname === "/app/account";

  // The link of the current page is filled, the others only show a background when you point at them.
  function linkClass(current: boolean) {
    return buttonVariants({ variant: current ? "secondary" : "ghost", size: "sm" });
  }

  return (
    <header className="px-4 pt-4 sm:px-6">
      <nav
        aria-label="App"
        className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-1 gap-y-2 rounded-xl bg-card px-3 py-2 ring-1 ring-foreground/10"
      >
        <Link
          href="/app"
          className="mr-3 rounded-md px-1 font-bold focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          Apprentice Clock
        </Link>
        {links.map(({ href, label, current }) => (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={linkClass(current)}
          >
            {label}
          </Link>
        ))}
        <Link
          href="/app/account"
          aria-current={accountCurrent ? "page" : undefined}
          className={`${linkClass(accountCurrent)} ml-auto`}
        >
          Account
        </Link>
        <button type="button" onClick={handleSignOut} className={linkClass(false)}>
          Sign out
        </button>
      </nav>
    </header>
  );
}
