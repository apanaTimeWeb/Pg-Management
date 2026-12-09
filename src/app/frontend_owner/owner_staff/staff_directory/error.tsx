'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <section role="alert" className="p-6 bg-card border border-border rounded-lg text-text-primary space-y-3">
    <h2 className="text-lg font-semibold">Staff directory unavailable</h2>
    <p className="text-sm text-secondary">Try again to reload this view.</p>
    <button type="button" onClick={reset} className="bg-primary-subtle border border-primary text-text-primary px-4 py-2 rounded-md focus-visible:outline-2 focus-visible:outline-border-focus">Try again</button>
  </section>;
}
