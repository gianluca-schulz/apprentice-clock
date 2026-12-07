import Link from "next/link";
import type { ReactNode } from "react";

// The blue band at the top of every screen of the app.
// "children" is an optional line below the name, for example "Today: Thursday 3 December".
// The band is dark blue in light and in dark mode, so the focus outline inside it is always yellow.
export function AppBand({ children }: { children?: ReactNode }) {
  return (
    <header className="bg-band px-6 py-5 text-on-band **:focus-visible:outline-sun! sm:px-10">
      <div className="mx-auto flex max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="rounded-md font-bold focus-visible:outline-3 focus-visible:outline-offset-3"
        >
          Apprentice Clock
        </Link>
        <Link
          href="/account"
          className="rounded-md font-semibold underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3"
        >
          Account
        </Link>
      </div>
      {children && (
        <div className="mx-auto mt-6 max-w-4xl text-lg font-semibold">
          {children}
        </div>
      )}
    </header>
  );
}
