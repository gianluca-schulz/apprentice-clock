import { ButtonLink } from "@/components/Button";
import { howItWorks } from "@/lib/made-up-data";

export default function LandingPage() {
  return (
    <main>
      {/* Hero section: the first thing a visitor sees, with the call to action. */}
      <section className="bg-band px-6 pt-10 pb-14 text-on-band **:focus-visible:outline-sun! sm:px-10">
        <div className="mx-auto max-w-4xl">
          <h1 className="max-w-[16ch] text-4xl leading-tight font-bold tracking-tight sm:text-6xl">
            One short report a day.
          </h1>
          <p className="mt-5 mb-8 max-w-[32ch] text-xl">
            Write what you did today. Your training log stays up to date.
          </p>
          <ButtonLink href="/signup">Create account</ButtonLink>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-10">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-5 list-decimal space-y-2 pl-6 text-lg">
          {howItWorks.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
