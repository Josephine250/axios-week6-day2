export default function SkeletonCard() {
  return (
    <div className="animate-pulse space-y-3 rounded-2xl border border-stone-200 bg-white p-4">
      <div className="aspect-square rounded-xl bg-stone-200" />
      <div className="h-4 w-3/4 rounded bg-stone-200" />
      <div className="h-4 w-1/3 rounded bg-stone-200" />
    </div>
  )
}