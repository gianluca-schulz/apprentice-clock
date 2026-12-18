"use client";

import { useSyncExternalStore } from "react";
import { todayText } from "@/lib/reports";

// Nothing to subscribe to: the date does not tell us when it changes.
function subscribe() {
  return () => {};
}

// Today's date as text, for example "Friday 18 December". It comes from the browser, because the server
// may be in another time zone. useSyncExternalStore reads a value that only the browser knows:
// on the server (the third argument) the text is empty, in the browser it is the real date.
// The empty paragraph keeps the space, so the page does not jump when the date appears.
export function TodayText({ className }: { className?: string }) {
  const text = useSyncExternalStore(
    subscribe,
    () => todayText(new Date()),
    () => "",
  );

  return <p className={className}>{text || " "}</p>;
}
