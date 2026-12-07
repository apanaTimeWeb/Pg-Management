'use client';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 p-8 text-center">
      <h2 className="text-2xl font-bold text-danger">Something went wrong in this module!</h2>
      <p role="alert" className="text-text-secondary">An unexpected error occurred. Try again or return to the workspace. Internal error details are not displayed.</p>
      <button type="button" onClick={() => reset()} className="min-h-[44px] px-4 py-2 bg-primary-subtle text-text-primary border border-border rounded-md hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus">Try again</button>
    </div>
  );
}
