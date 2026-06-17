import { Skeleton } from "@/components/ui/skeleton";

function SkeletonCard() {
  return (
    <div className="space-y-4">
      {/* image */}
      <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
      {/* info */}
      <div className="space-y-2 px-1">
        <div className="flex justify-between items-start gap-2">
          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-3.5 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <Skeleton className="h-3.5 w-20" />
        </div>
      </div>
    </div>
  );
}

export function WatchCardSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
