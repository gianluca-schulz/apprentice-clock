import { ButtonLink } from "@/components/ButtonLink";
import { Card, CardContent } from "@/components/ui/card";

// The steps under "How it works".
const howItWorks = [
  "Create an account.",
  "Write your report at the end of the day.",
  "Find every earlier report in one list.",
];

// The landing page is a "bento" grid: big rounded cards of different sizes.
// On a phone the cards are stacked, from the tablet width (md) on they sit side by side in 12 columns.
export default function LandingPage() {
  return (
    <main className="mx-auto grid w-full max-w-5xl gap-4 px-4 py-6 sm:px-6 md:grid-cols-12">
      {/* The hero card: the first thing a visitor sees, with the call to action.
          The card is dark blue in light and in dark mode, so the focus ring inside it is always yellow. */}
      <section className="flex flex-col gap-6 rounded-xl bg-band p-8 text-on-band [--ring:var(--sun)] sm:p-12 md:col-span-8">
        <h1 className="max-w-[14ch] text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
          One short report a day.
        </h1>
        <p className="max-w-[32ch] text-xl text-on-band/80">
          Write what you did today. Your training log stays up to date.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ButtonLink href="/signup">Create account</ButtonLink>
          <ButtonLink
            href="/login"
            variant="outline"
            className="border-on-band/40 text-on-band hover:bg-on-band/10 hover:text-on-band"
          >
            Log in
          </ButtonLink>
        </div>
      </section>

      <Card className="justify-center [--card-spacing:--spacing(8)] md:col-span-4">
        <CardContent className="grid gap-2">
          <p className="text-6xl font-bold tracking-tight text-primary">1 / day</p>
          <p className="text-lg text-muted-foreground">
            One report per day, with a title and a short description.
          </p>
        </CardContent>
      </Card>

      <h2 className="px-2 pt-6 text-2xl font-bold md:col-span-12">How it works</h2>
      <ol className="grid gap-4 md:col-span-12 md:grid-cols-3">
        {howItWorks.map((step, index) => (
          <li key={step}>
            <Card className="h-full [--card-spacing:--spacing(8)]">
              <CardContent className="grid gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-10 items-center justify-center rounded-full bg-sun font-bold text-on-sun"
                >
                  {index + 1}
                </span>
                <p className="text-lg font-semibold">{step}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </main>
  );
}
