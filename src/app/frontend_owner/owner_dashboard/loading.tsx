/** Existing route boundary: reserve approximate dashboard card and chart space. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-6">
      <p className="text-secondary">Loading...</p>
      <div aria-hidden="true" className="grid grid-cols-1 lg:grid-cols-3 gap-6 motion-safe:animate-pulse">
        {[0, 1, 2].map(i => <div key={i} className="min-h-48 rounded-3xl bg-skeleton-base" />)}
        <div className="lg:col-span-3 min-h-64 rounded-3xl bg-skeleton-base" />
        <div className="min-h-64 rounded-3xl bg-skeleton-base" />
        <div className="lg:col-span-2 min-h-64 rounded-3xl bg-skeleton-base" />
      </div>
    </div>
  );
}
