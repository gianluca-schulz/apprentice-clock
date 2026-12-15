import { ButtonLink, Button } from "@/components/Button";
import { monthOptions } from "@/lib/made-up-data";

type ReportFilterProps = {
  // The years that have reports, for the year select.
  years: number[];
  // The current choice (from the URL). Empty means "all".
  year?: number;
  month?: number;
};

const selectClass =
  "rounded-xl border-2 border-border bg-panel px-4 py-2 text-text " +
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus";

// The filter above the list: year and month. It is a normal GET form, so the choice goes into the URL
// (for example /app/reports?year=2026&month=11). No JavaScript is needed, and the page can be reloaded or shared.
export function ReportFilter({ years, year, month }: ReportFilterProps) {
  return (
    <form
      method="get"
      action="/app/reports"
      aria-label="Filter reports"
      className="flex flex-wrap items-end gap-4"
    >
      <div className="grid gap-1">
        <label htmlFor="filter-year" className="text-sm font-semibold">
          Year
        </label>
        <select id="filter-year" name="year" defaultValue={year ?? ""} className={selectClass}>
          <option value="">All years</option>
          {years.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-1">
        <label htmlFor="filter-month" className="text-sm font-semibold">
          Month
        </label>
        <select id="filter-month" name="month" defaultValue={month ?? ""} className={selectClass}>
          <option value="">All months</option>
          {monthOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.name}
            </option>
          ))}
        </select>
      </div>
      <Button type="submit" variant="secondary" size="sm">
        Apply
      </Button>
      {(year || month) && (
        <ButtonLink href="/app/reports" variant="secondary" size="sm">
          Clear filter
        </ButtonLink>
      )}
    </form>
  );
}
