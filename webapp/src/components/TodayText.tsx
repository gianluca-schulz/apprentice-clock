"use client";

import { useSyncExternalStore } from "react";
import { todayText } from "@/lib/reports";

function subscribe() {
  return () => {};
}

export function TodayText({ className }: { className?: string }) {
  const text = useSyncExternalStore(
    subscribe,
    () => todayText(new Date()),
    () => "",
  );

  return <p className={className}>{text || " "}</p>;
}
