"use client";

import { useId, useState } from "react";
import type { Matcher } from "react-day-picker";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatDay, fromDayText, toDayText } from "@/lib/dates";

type DatePickerProps = {
  label: string;
  // What the button shows while no day is chosen.
  placeholder?: string;
  hint?: string;
  // The day that is chosen at the start, as text like "2026-12-02". The picker then keeps the choice itself.
  defaultValue?: string;
  // Or: the picker shows exactly this day (null = no day) and only reports changes. The screen keeps the choice.
  // The filter does this, because its choice lives in the URL.
  value?: string | null;
  // Called with the chosen day as text, or with undefined if the person un-chooses it.
  onChange?: (value: string | undefined) => void;
  // If the picker is part of a form: the name under which the form sends the chosen day.
  name?: string;
  // True if a day must always be chosen (a report always needs a day).
  required?: boolean;
  // The first and last day that can be chosen, and single days that cannot be chosen.
  minDay?: string;
  maxDay?: string;
  disabledDays?: string[];
};

// One date picker: a button that opens a calendar. It is the shadcn Popover with the shadcn Calendar inside.
// The person chooses one day. The filter uses two of them (From and To), the create screen uses one.
// It is a client component, because it remembers the chosen day and if the calendar is open (useState).
export function DatePicker({
  label,
  placeholder = "Choose a day",
  hint,
  defaultValue,
  value: controlledValue,
  onChange,
  name,
  required = false,
  minDay,
  maxDay,
  disabledDays = [],
}: DatePickerProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [ownValue, setOwnValue] = useState<string | undefined>(defaultValue);
  const value = controlledValue !== undefined ? (controlledValue ?? undefined) : ownValue;
  const date = fromDayText(value);

  // The days the calendar greys out.
  const disabled: Matcher[] = [];
  const first = fromDayText(minDay);
  const last = fromDayText(maxDay);
  if (first) disabled.push({ before: first });
  if (last) disabled.push({ after: last });
  for (const text of disabledDays) {
    const day = fromDayText(text);
    if (day) disabled.push(day);
  }

  function onSelect(next: Date | undefined) {
    if (!next && required) return;
    const text = next ? toDayText(next) : undefined;
    setOwnValue(text);
    onChange?.(text);
  }

  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="text-base font-semibold">
        {label}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id={id}
          aria-describedby={hint ? `${id}-hint` : undefined}
          render={
            <Button
              variant="outline"
              className="min-w-48 justify-start bg-card font-normal data-[empty=true]:text-muted-foreground"
              data-empty={!date}
            />
          }
        >
          <CalendarIcon aria-hidden="true" />
          {value && date ? formatDay(value) : placeholder}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-0">
          <Calendar
            mode="single"
            weekStartsOn={1}
            selected={date}
            defaultMonth={date ?? last ?? first}
            disabled={disabled}
            onSelect={onSelect}
          />
        </PopoverContent>
      </Popover>
      {name && <input type="hidden" name={name} value={value ?? ""} />}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
