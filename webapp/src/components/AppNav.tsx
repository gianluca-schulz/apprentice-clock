"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/app", label: "Home" },
  { href: "/app/reports/new", label: "New report" },
];

// The navigation inside the app, under the navbar.
// It is a client component, because it needs the current URL (usePathname) to mark the current page.
export function AppNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="App" className="border-b-2 border-line bg-panel px-6 sm:px-10">
      <ul className="mx-auto flex max-w-2xl gap-2 py-2">
        {links.map(({ href, label }) => {
          const current = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={`inline-block rounded-full px-4 py-1.5 font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                  current ? "bg-line text-text" : "text-muted hover:text-text"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
