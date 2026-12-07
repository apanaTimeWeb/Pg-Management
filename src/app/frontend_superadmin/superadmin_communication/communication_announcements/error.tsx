'use client';

// Render failures only; a verified query/transport error must use its own inline state.
export default function SuperadminCommunicationAnnouncementsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section role="alert" className="flex min-h-40 flex-col items-start gap-4 rounded-lg border border-border bg-card p-4 sm:p-6">
      <h2 className="text-xl font-semibold text-text-primary">Communication center unavailable</h2>
      <p className="text-sm text-text-secondary">This view could not be displayed. Try again. Internal error details are not shown.</p>
      <button type="button" onClick={() => reset()} className="min-h-[44px] min-w-[44px] rounded-md border border-border bg-primary-subtle px-4 py-2 text-text-primary hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Try again</button>
    </section>
  );
}
