'use client';

/** Existing route boundary; never display raw exception details. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="p-8 bg-card border border-border rounded-xl space-y-3">
      <h2 className="text-lg font-bold text-primary-text">Something went wrong!</h2>
      <button type="button" onClick={reset} className="bg-primary-subtle text-primary-text px-4 py-2 rounded focus-visible:outline-2 focus-visible:outline-border-focus">Try again</button>
    </div>
  );
}
