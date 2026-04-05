export function SkeletonCard() {
  return (
    <div className="w-40 flex-shrink-0">
      <div className="skeleton w-40 h-40 rounded-2xl" />
      <div className="mt-2.5 space-y-1.5 px-0.5">
        <div className="skeleton h-3 w-28 rounded-full" />
        <div className="skeleton h-2.5 w-20 rounded-full" />
      </div>
    </div>
  )
}

export function SkeletonRow() {
  return (
    <section className="mb-10">
      <div className="skeleton h-5 w-36 rounded-full mb-4 mx-6 md:mx-10" />
      <div className="flex gap-4 px-6 md:px-10 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    </section>
  )
}

export function SkeletonDetail() {
  return (
    <div className="p-6 md:p-10 space-y-8">
      <div className="flex gap-6 items-end">
        <div className="skeleton w-44 h-44 rounded-2xl flex-shrink-0" />
        <div className="flex-1 space-y-3 pb-2">
          <div className="skeleton h-3 w-16 rounded-full" />
          <div className="skeleton h-8 w-56 rounded-xl" />
          <div className="skeleton h-3.5 w-36 rounded-full" />
          <div className="skeleton h-3 w-28 rounded-full" />
        </div>
      </div>
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-14 rounded-xl" />
        ))}
      </div>
    </div>
  )
}
