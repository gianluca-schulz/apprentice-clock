import type { Report } from "@/lib/api";
import { fromDayText, toDayText } from "@/lib/dates";

// Helpers for the report screens. They work on the reports the API sends (see api.ts).
// A day is text like "2026-12-02" (see dates.ts), so two days can be compared as text.

export type ReportGroup = { month: string; reports: Report[] };

// How many days back a report for a past day can be written (not counting today).
const CREATABLE_DAYS = 30;

// "Thursday 3 December", for the top of the app screens. The date comes from the browser.
export function todayText(today: Date): string {
  return today.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

// "Wed 2 Dec", for one row in a list.
export function reportDateText(day: string): string {
  const date = fromDayText(day);
  if (!date) return day;
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

// Keeps the reports whose day is between from and to. An empty end means "no limit".
// The backend cannot filter yet, so the browser does it.
export function filterByDays(reports: Report[], from?: string, to?: string): Report[] {
  return reports.filter((report) => (!from || report.date >= from) && (!to || report.date <= to));
}

// Groups reports (newest first) by month, for example "December 2026".
export function groupByMonth(reports: Report[]): ReportGroup[] {
  const groups: ReportGroup[] = [];
  for (const report of reports) {
    const date = fromDayText(report.date);
    const label = date
      ? date.toLocaleDateString("en-GB", { month: "long", year: "numeric" })
      : report.date;
    const last = groups[groups.length - 1];
    if (last && last.month === label) {
      last.reports.push(report);
    } else {
      groups.push({ month: label, reports: [report] });
    }
  }
  return groups;
}

// The first and the last day for which a report can be written for a past day:
// the 30 days before today.
export function creatableDays(today: Date): { first: string; last: string } {
  const last = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const first = new Date(today.getFullYear(), today.getMonth(), today.getDate() - CREATABLE_DAYS);
  return { first: toDayText(first), last: toDayText(last) };
}

// The days in that range that have no report yet, newest first.
export function freeDays(reportedDays: string[], today: Date): string[] {
  const reported = new Set(reportedDays);
  const days: string[] = [];
  for (let back = 1; back <= CREATABLE_DAYS; back++) {
    const day = toDayText(new Date(today.getFullYear(), today.getMonth(), today.getDate() - back));
    if (!reported.has(day)) days.push(day);
  }
  return days;
}
