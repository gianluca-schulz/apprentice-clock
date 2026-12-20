import type { Report } from "@/lib/api";
import { toDayText } from "@/lib/dates";

export type ReportGroup = { month: string; reports: Report[] };

const CREATABLE_DAYS = 30;

export function todayText(today: Date): string {
  return today.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

export function reportDateText(date: Date): string {
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

export function groupByMonth(reports: Report[]): ReportGroup[] {
  const groups: ReportGroup[] = [];
  for (const report of reports) {
    const label = report.date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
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
