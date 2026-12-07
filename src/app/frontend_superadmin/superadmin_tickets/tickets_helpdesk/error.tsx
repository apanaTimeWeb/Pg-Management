'use client';
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <div role="alert" className="p-8 text-danger"><h2 className="text-xl font-semibold">Something went wrong!</h2><button type="button" onClick={() => reset()} className="mt-4 min-h-11 bg-primary-subtle text-text-primary border border-border px-4 py-2 rounded-md hover:bg-overlay">Try again</button></div>;
}
