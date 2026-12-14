"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

type DatePopoverProps = {
  // The visible label above the button, for example "Period" or "Day".
  label: string;
  // What the button shows: the current choice, or a hint like "Choose a day".
  summary: string;
  // The content of the popup, normally a calendar. It gets a function that closes the popup.
  children: (close: () => void) => ReactNode;
};

// A button that opens a popup below it. It knows nothing about calendars:
// the screen puts the calendar inside. It is a client component, because it remembers if the popup
// is open (useState) and listens to the keyboard and the mouse (useEffect).
export function DatePopover({ label, summary, children }: DatePopoverProps) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  // True if the last close came from a click somewhere else on the page. Then the focus must stay
  // where the person clicked, and not jump back to the button.
  const closedByOutsideClick = useRef(false);
  const wasOpen = useRef(false);

  function close() {
    setOpen(false);
  }

  // When the popup closes (Escape or a chosen day), the keyboard focus goes back to the button,
  // so you do not lose your place.
  useEffect(() => {
    if (wasOpen.current && !open && !closedByOutsideClick.current) {
      button.current?.focus();
    }
    if (open) closedByOutsideClick.current = false;
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    // A click outside of the button and the popup closes it.
    function onPointerDown(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) {
        closedByOutsideClick.current = true;
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    // The cleanup removes the listeners again when the popup closes, so they do not pile up.
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative grid gap-1">
      <span id={`${id}-label`} className="text-sm font-semibold">
        {label}
      </span>
      <button
        ref={button}
        id={`${id}-button`}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={`${id}-popup`}
        aria-labelledby={`${id}-label ${id}-button`}
        onClick={() => setOpen(!open)}
        className={
          "flex min-w-56 cursor-pointer items-center justify-between gap-4 rounded-xl border-2 border-border " +
          "bg-panel px-4 py-2 text-left text-text hover:border-accent " +
          "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus"
        }
      >
        <span>{summary}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div
          id={`${id}-popup`}
          role="dialog"
          aria-label={label}
          className="absolute top-full left-0 z-10 mt-2 rounded-xl border-2 border-border bg-panel p-3 shadow-lg"
        >
          {children(close)}
        </div>
      )}
    </div>
  );
}
