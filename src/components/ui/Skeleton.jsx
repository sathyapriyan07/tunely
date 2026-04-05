export function SkeletonCard() {
  return (
    <div className="w-44 flex-shrink-0">
      <div className="skeleton w-44 h-44 rounded-xl" />
      <div className="mt-2 space-y-1.5">
        <div className="skeleton h-3.5 w-32 rounded" />
        <div className="skeleton h-3 w-20 rounded" />
      </div>
    </div>
  )
}

export function SkeletonRow() {
  return (
    <section className="mb-10">
      <div className="skeleton h-6 w-40 rounded mb-4 mx-4 md:mx-8" />
      <div className="flex gap-4 px-4 md:px-8 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    </section>
  )
}

export function SkeletonDetail() {
  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex gap-6">
        <div className="skeleton w-48 h-48 rounded-xl flex-shrink-0" />
        <div className="flex-1 space-y-3 pt-4">
          <div className="skeleton h-8 w-64 rounded" />
          <div className="skeleton h-4 w-40 rounded" />
          <div className="skeleton h-4 w-32 rounded" />
        </div>
      </div>
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-14 rounded-lg" />
        ))}
      </div>
    </div>
  )
}
