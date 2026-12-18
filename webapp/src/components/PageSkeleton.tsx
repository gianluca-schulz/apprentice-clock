import { Skeleton } from "@/components/ui/skeleton";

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
