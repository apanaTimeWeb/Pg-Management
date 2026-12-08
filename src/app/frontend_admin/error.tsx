"use client";

import { adminNavigationTranslator } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';

// Do not expose exception payloads, claim telemetry or redirect to unsafe routes.
export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = adminNavigationTranslator('en');
  const hi = adminNavigationTranslator('hi');
  return (
    <section role="alert" className="flex min-h-64 flex-col items-center justify-center gap-3 bg-page p-6 text-center text-primary-text">
      <h2 className="text-xl font-semibold">{t('errorTitle')}</h2>
      <p lang="hi">{hi('errorTitle')}</p>
      <p className="max-w-md text-secondary">{t('errorDetail')}</p>
      <p lang="hi" className="max-w-md text-secondary">{hi('errorDetail')}</p>
      <button type="button" onClick={reset} className="min-h-11 rounded-lg border border-border bg-primary-subtle px-4 font-semibold focus-visible:outline-2 focus-visible:outline-border-focus">{t('retry')} / <span lang="hi">{hi('retry')}</span></button>
    </section>
  );
}
