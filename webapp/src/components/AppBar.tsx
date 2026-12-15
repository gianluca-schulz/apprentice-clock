"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The app bar: the bar at the top of every page under /app. It replaces the navbar there,
// so there is only ever one bar on a screen.
// It is a client component, because it needs the current URL (usePathname) to mark the current page.
// It is dark blue in light and in dark mode, so the focus outline inside it is always yellow.
export function AppBar() {
  const pathname = usePathname();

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

  const linkClass =
    "inline-block rounded-full px-4 py-1.5 text-sm font-semibold focus-visible:outline-3 focus-visible:outline-offset-2";

  return (
    <header className="bg-band px-6 text-on-band **:focus-visible:outline-sun! sm:px-10">
      <nav
        aria-label="App"
        className="mx-auto flex max-w-2xl flex-wrap items-center gap-x-2 gap-y-2 py-3"
      >
        <Link
          href="/app"
          className="mr-3 rounded-lg font-bold focus-visible:outline-3 focus-visible:outline-offset-3"
        >
          Apprentice Clock
        </Link>
        {links.map(({ href, label, current }) => (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={`${linkClass} ${
              current ? "bg-on-band/20" : "hover:bg-on-band/10"
            }`}
          >
            {label}
          </Link>
        ))}
        <Link
          href="/app/account"
          aria-current={accountCurrent ? "page" : undefined}
          className={`${linkClass} ml-auto ${
            accountCurrent ? "bg-on-band/20" : "underline underline-offset-4 hover:bg-on-band/10"
          }`}
        >
          Account
        </Link>
      </nav>
    </header>
  );
}
