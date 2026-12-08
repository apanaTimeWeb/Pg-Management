'use client';

import { dashboardTranslator } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewStatCards';
import type { DashboardLocale } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewStatCards';

export type DashboardUnavailableState = 'blocked' | 'empty' | 'error' | 'timeout' | 'unauthorized' | 'forbidden';
export function AdminDashboardOverviewEmptyState({ state, locale = 'en', onRetry, onSelectAll }: {
  state: DashboardUnavailableState; locale?: DashboardLocale; onRetry?: () => void; onSelectAll?: () => void;
}) {
  const t = dashboardTranslator(locale);
  const messages = {
    blocked: ['blockedTitle', 'blockedDetail'], empty: ['emptyTitle', 'emptyDetail'],
    error: ['errorTitle', 'errorDetail'], timeout: ['timeoutTitle', 'timeoutDetail'],
    unauthorized: ['sessionTitle', 'sessionDetail'], forbidden: ['permissionTitle', 'permissionDetail'],
  } as const;
  const [title, detail] = messages[state];
  return <section lang={locale} className="grid min-h-64 place-items-center rounded-lg border border-border bg-card p-6 text-primary-text">
    <div className="max-w-lg space-y-3 text-center" role={state === 'error' || state === 'timeout' || state === 'unauthorized' || state === 'forbidden' ? 'alert' : 'status'}>
      <svg aria-hidden="true" className="mx-auto h-10 w-10 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9h8M8 13h5"/></svg>
      <h2 className="text-xl font-semibold">{t(title)}</h2><p className="text-sm text-secondary">{t(detail)}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {(state === 'error' || state === 'timeout') && onRetry && <button type="button" onClick={onRetry} className="min-h-11 rounded-md border border-border bg-primary-subtle px-4 font-medium focus-visible:outline-2 focus-visible:outline-border-focus">{t('retry')}</button>}
        {state === 'empty' && onSelectAll && <button type="button" onClick={onSelectAll} className="min-h-11 rounded-md border border-border px-4 focus-visible:outline-2 focus-visible:outline-border-focus">{t('backAll')}</button>}
        {state === 'empty' && !onSelectAll && <button type="button" disabled className="min-h-11 cursor-not-allowed rounded-md border border-border bg-input px-4 text-secondary">{t('createProperty')} — {t('actionUnavailable')}</button>}
      </div>
    </div>
  </section>;
}
