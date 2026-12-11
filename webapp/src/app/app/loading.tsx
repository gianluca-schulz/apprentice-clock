// Shown while a page under /app is loading. Next.js uses this file automatically.
// The grey blocks pulse (unless the person asked for less motion).
export default function Loading() {
  return (
    <div role="status" className="grid gap-4 motion-safe:animate-pulse">
      <span className="sr-only">Loading...</span>
      <div className="h-8 w-1/2 rounded-lg bg-line" />
      <div className="h-32 rounded-xl bg-line" />
      <div className="h-16 rounded-xl bg-line" />
    </div>
  );
}
