// Small helpers for dates. A day is written as text like "2026-11-30" (year-month-day).
// The same text goes into the URL and into the form, and you can compare two of them as text:
// "2026-11-03" < "2026-12-02" is true.

// A Date from the calendar, as "2026-11-30". It uses the local day, so a day never jumps by one.
export function toDayText(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// "2026-11-30" as a Date. Returns undefined if the text is not a real day (for example "2026-02-31").
export function fromDayText(text: string | undefined): Date | undefined {
  if (!text || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return undefined;
  const [year, month, day] = text.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const isRealDay =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return isRealDay ? date : undefined;
}

// "30 Nov 2026", for the button that shows the choice.
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatDay(text: string): string {
  const date = fromDayText(text);
  return date ? formatDate(date) : text;
}
