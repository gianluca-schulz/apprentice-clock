"use client";

import { useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { DatePicker } from "@/components/DatePicker";

type ReportFilterProps = {
  // The current choice (from the URL), as text like "2026-11-03". Empty means "no limit".
  from?: string;
  to?: string;
};

// The filter above the list: two date pickers, "From" and "To".
// As soon as one of them changes, the URL changes (for example /app/reports?from=2026-11-03&to=2026-11-30)
// and the page shows the matching reports. One end alone works too.
// The URL is the one place that holds the choice. The pickers only show what the URL says,
// so "Clear filter", the back button and a reload always match what is on the screen.
// It is a client component, because it changes the URL (useRouter) and needs React's transition tools.
export function ReportFilter({ from, to }: ReportFilterProps) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  // While the page loads for the new URL, show the new choice already (optimistic).
  // When the page has arrived, the real values from the URL take over again.
  const [range, setRange] = useOptimistic<{ from?: string; to?: string }>({ from, to });

  function change(next: { from?: string; to?: string }) {
    const query = new URLSearchParams();
    if (next.from) query.set("from", next.from);
    if (next.to) query.set("to", next.to);
    const text = query.toString();
    startTransition(() => {
      setRange(next);
      router.push(text ? `/app/reports?${text}` : "/app/reports");
    });
  }

  return (
    <div role="group" aria-label="Filter reports" className="flex flex-wrap items-end gap-3">
      {/* From cannot be after To, and To cannot be before From. */}
      <DatePicker
        label="From"
        placeholder="Start date"
        value={range.from ?? null}
        maxDay={range.to}
        onChange={(value) => change({ ...range, from: value })}
      />
      <DatePicker
        label="To"
        placeholder="End date"
        value={range.to ?? null}
        minDay={range.from}
        onChange={(value) => change({ ...range, to: value })}
      />
      {(range.from || range.to) && (
        <ButtonLink href="/app/reports" variant="outline" size="sm" className="mb-1">
          Clear filter
        </ButtonLink>
      )}
    </div>
  );
}
