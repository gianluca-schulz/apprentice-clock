import type { Report } from "@/lib/api";
import { fromDayText, toDayText } from "@/lib/dates";

export type ReportGroup = { month: string; reports: Report[] };

const CREATABLE_DAYS = 30;

export function todayText(today: Date): string {
  return today.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

export function reportDateText(day: string): string {
  const date = fromDayText(day);
  if (!date) return day;
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

export function filterByDays(reports: Report[], from?: string, to?: string): Report[] {
  return reports.filter((report) => (!from || report.date >= from) && (!to || report.date <= to));
}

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

export function creatableDays(today: Date): { first: string; last: string } {
  const last = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const first = new Date(today.getFullYear(), today.getMonth(), today.getDate() - CREATABLE_DAYS);
  return { first: toDayText(first), last: toDayText(last) };
}

export function freeDays(reportedDays: string[], today: Date): string[] {
  const reported = new Set(reportedDays);
  const days: string[] = [];
  for (let back = 1; back <= CREATABLE_DAYS; back++) {
    const day = toDayText(new Date(today.getFullYear(), today.getMonth(), today.getDate() - back));
    if (!reported.has(day)) days.push(day);
  }
  return days;
}
