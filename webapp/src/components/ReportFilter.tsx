"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DayPicker } from "react-day-picker";
import type { DateRange } from "react-day-picker";
import { ButtonLink } from "@/components/Button";
import { DatePopover } from "@/components/DatePopover";
import { formatDay, fromDayText, toDayText } from "@/lib/dates";

type ReportFilterProps = {
  // The current choice (from the URL), as text like "2026-11-03". Empty means "no filter".
  from?: string;
  to?: string;
};

// The filter above the list: one calendar popup to choose a period.
// As soon as both ends of the period are chosen, the URL changes (for example
// /app/reports?from=2026-11-03&to=2026-11-30) and the page shows the matching reports.
// The URL holds the choice, so the page can be reloaded or shared.
// It is a client component, because it remembers the choice (useState) and changes the URL (useRouter).
export function ReportFilter({ from, to }: ReportFilterProps) {
  const router = useRouter();
  const [range, setRange] = useState<DateRange | undefined>(
    from || to ? { from: fromDayText(from), to: fromDayText(to) } : undefined,
  );

  function summary() {
    if (!range?.from) return "All reports";
    const start = formatDay(toDayText(range.from));
    // Only the first day is chosen so far: the person still has to click the last day.
    return range.to ? `${start} – ${formatDay(toDayText(range.to))}` : `${start} – choose the last day`;
  }

  function onSelect(next: DateRange | undefined, close: () => void) {
    setRange(next);
    if (next?.from && next?.to) {
      const query = new URLSearchParams({ from: toDayText(next.from), to: toDayText(next.to) });
      router.push(`/app/reports?${query}`);
      close();
    }
  }

  return (
    <div role="group" aria-label="Filter reports" className="flex flex-wrap items-end gap-4">
      <DatePopover label="Period" summary={summary()}>
        {(close) => (
          <DayPicker
            mode="range"
            className="day-picker"
            weekStartsOn={1}
            selected={range}
            defaultMonth={range?.from}
            onSelect={(next) => onSelect(next, close)}
          />
        )}
      </DatePopover>
      {(from || to) && (
        <ButtonLink href="/app/reports" variant="secondary" size="sm">
          Clear filter
        </ButtonLink>
      )}
    </div>
  );
}
