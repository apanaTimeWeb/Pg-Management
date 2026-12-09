export default function Loading() {
  return <div role="status" aria-label="Loading staff directory" aria-busy="true" className="space-y-4 p-4">
    <div aria-hidden="true" className="h-8 w-48 rounded-md bg-skeleton-base motion-safe:animate-pulse" />
    <div aria-hidden="true" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[1, 2, 3].map(id => <div key={id} className="h-48 rounded-lg border border-border bg-skeleton-base motion-safe:animate-pulse" />)}
    </div>
  </div>;
}
