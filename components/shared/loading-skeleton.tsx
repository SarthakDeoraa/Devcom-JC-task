export function MovieCardSkeleton() {
  return (
    <div className="flex-shrink-0 w-[160px] md:w-[200px]">
      <div className="aspect-[2/3] rounded-xl animate-shimmer" />
      <div className="mt-3 space-y-2">
        <div className="h-4 w-3/4 rounded animate-shimmer" />
        <div className="h-3 w-1/2 rounded animate-shimmer" />
      </div>
    </div>
  );
}

export function MovieCarouselSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HeroBannerSkeleton() {
  return (
    <div className="relative w-full h-[70vh] min-h-[500px] animate-shimmer rounded-none">
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
        <div className="h-8 w-64 rounded animate-shimmer mb-4" />
        <div className="h-12 w-96 max-w-full rounded animate-shimmer mb-4" />
        <div className="h-4 w-80 max-w-full rounded animate-shimmer mb-6" />
        <div className="flex gap-4">
          <div className="h-12 w-40 rounded-full animate-shimmer" />
          <div className="h-12 w-40 rounded-full animate-shimmer" />
        </div>
      </div>
    </div>
  );
}

export function MovieGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i}>
          <div className="aspect-[2/3] rounded-xl animate-shimmer" />
          <div className="mt-3 space-y-2">
            <div className="h-4 w-3/4 rounded animate-shimmer" />
            <div className="h-3 w-1/2 rounded animate-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="relative w-full h-[50vh] animate-shimmer" />
      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-[250px] aspect-[2/3] rounded-xl animate-shimmer shrink-0" />
          <div className="flex-1 space-y-4 pt-4">
            <div className="h-10 w-3/4 rounded animate-shimmer" />
            <div className="h-6 w-1/2 rounded animate-shimmer" />
            <div className="h-4 w-full rounded animate-shimmer" />
            <div className="h-4 w-full rounded animate-shimmer" />
            <div className="h-4 w-2/3 rounded animate-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}
