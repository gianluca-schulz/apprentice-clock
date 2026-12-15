import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { buttonVariants } from "@/components/ui/button";

// The navbar: a floating pill at the top of the public pages (landing page, log in, sign up, status).
// It is rendered once, in the (site) layout. Inside the app, the app bar takes its place.
export function Navbar() {
  return (
    <header className="px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl bg-card py-2 pr-2 pl-6 ring-1 ring-foreground/10"
      >
        <Link
          href="/"
          className="rounded-md text-lg font-bold focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          Apprentice Clock
        </Link>
        <div className="flex items-center gap-1">
          <Link href="/login" className={buttonVariants({ variant: "ghost", size: "default" })}>
            Log in
          </Link>
          <ButtonLink href="/signup">Create account</ButtonLink>
        </div>
      </nav>
    </header>
  );
}
