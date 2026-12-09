import Link from "next/link";
import { ButtonLink } from "@/components/Button";

// The navbar: the strip at the top of the public pages (landing page, log in, sign up, status).
// It is rendered once, in the (site) layout. Inside the app, the app bar takes its place.
// The navbar is dark blue in light and in dark mode, so the focus outline inside it is always yellow.
export function Navbar() {
  return (
    <header className="bg-band px-6 text-on-band **:focus-visible:outline-sun! sm:px-10">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4"
      >
        <Link
          href="/"
          className="rounded-lg font-bold focus-visible:outline-3 focus-visible:outline-offset-3"
        >
          Apprentice Clock
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="rounded-lg text-sm font-semibold underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3"
          >
            Log in
          </Link>
          <ButtonLink href="/signup" size="sm">
            Create account
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}
