import Link from "next/link";
import type { ReactNode } from "react";

type BandLink = { href: string; label: string };

// The blue band at the top of every screen.
// - link: the link on the right. Default is "Account". Use null for no link.
// - tall: more space below, for the landing page where the headline sits in the band.
// - children: whatever goes below the name, for example "Today: Thursday 3 December".
// The band is dark blue in light and in dark mode, so the focus outline inside it is always yellow.
export function AppBand({
  link = { href: "/account", label: "Account" },
  tall = false,
  children,
}: {
  link?: BandLink | null;
  tall?: boolean;
  children?: ReactNode;
}) {
  return (
    <header
      className={`bg-band px-6 text-on-band **:focus-visible:outline-sun! sm:px-10 ${
        tall ? "pt-5 pb-14" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="rounded-lg font-bold focus-visible:outline-3 focus-visible:outline-offset-3"
        >
          Apprentice Clock
        </Link>
        {link && (
          <Link
            href={link.href}
            className="rounded-lg font-semibold underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3"
          >
            {link.label}
          </Link>
        )}
      </div>
      {children && <div className="mx-auto mt-6 max-w-4xl">{children}</div>}
    </header>
  );
}
