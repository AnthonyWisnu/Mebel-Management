import { Skeleton } from "@/components/ui/skeleton";

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="rounded-xl border border-border bg-[--surface] p-4 shadow-[var(--shadow-sm)]">
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton className="mb-3 h-12 last:mb-0" key={index} />
      ))}
    </div>
  );
}

export function MetricSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-[--surface] p-6 shadow-[var(--shadow-sm)]">
      <Skeleton className="mb-4 size-5" />
      <Skeleton className="mb-3 h-4 w-32" />
      <Skeleton className="h-8 w-40" />
    </div>
  );
}
