"use client";

import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { DatePopover } from "@/components/DatePopover";
import { formatDay, fromDayText, toDayText } from "@/lib/dates";

type DayFieldProps = {
  // The name of the field in the form. The form sends the chosen day under this name.
  name: string;
  label: string;
  hint?: string;
  // The day that is chosen at the start, as text like "2026-12-02".
  defaultValue?: string;
  // The first and last day that can be chosen.
  firstDay: string;
  lastDay: string;
  // Days that cannot be chosen, for example because they have a report already.
  disabledDays: string[];
};

// Choose one day in a calendar popup. The popup is the look; the chosen day is also kept in a hidden
// input, so a normal form sends it like any other field.
// It is a client component, because it remembers the chosen day (useState).
export function DayField({ name, label, hint, defaultValue, firstDay, lastDay, disabledDays }: DayFieldProps) {
  const [day, setDay] = useState<Date | undefined>(fromDayText(defaultValue));

  return (
    <div className="grid gap-2">
      <DatePopover label={label} summary={day ? formatDay(toDayText(day)) : "Choose a day"}>
        {(close) => (
          <DayPicker
            mode="single"
            className="day-picker"
            weekStartsOn={1}
            selected={day}
            defaultMonth={day ?? fromDayText(lastDay)}
            startMonth={fromDayText(firstDay)}
            endMonth={fromDayText(lastDay)}
            disabled={[
              { before: fromDayText(firstDay)! },
              { after: fromDayText(lastDay)! },
              ...disabledDays.map((text) => fromDayText(text)!),
            ]}
            // required: a click on the chosen day does not un-choose it, a report always needs a day.
            required
            onSelect={(next) => {
              setDay(next);
              close();
            }}
          />
        )}
      </DatePopover>
      <input type="hidden" name={name} value={day ? toDayText(day) : ""} />
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
    </div>
  );
}
