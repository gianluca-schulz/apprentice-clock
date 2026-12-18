import { Skeleton } from "@/components/ui/skeleton";

// The grey blocks shown while a page loads. They pulse (unless the person asked for less motion).
// Used by app/app/loading.tsx and by the components that load their data in the browser.
export function PageSkeleton() {
  return (
    <div role="status" className="grid gap-4">
      <span className="sr-only">Loading...</span>
      <Skeleton className="h-8 w-1/2 motion-reduce:animate-none" />
      <Skeleton className="h-32 motion-reduce:animate-none" />
      <Skeleton className="h-16 motion-reduce:animate-none" />
    </div>
  );
}
