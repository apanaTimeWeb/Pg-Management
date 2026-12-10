// @ts-nocheck
'use client';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return <div className="p-8 text-danger"><h2 data-testid="owner_reports_business_intelligence-error-message">Something went wrong!</h2><button data-testid="owner_reports_business_intelligence-error-retry" onClick={() => reset()} className="mt-4 bg-primary px-4 py-2 rounded">Try again</button></div>;
}
