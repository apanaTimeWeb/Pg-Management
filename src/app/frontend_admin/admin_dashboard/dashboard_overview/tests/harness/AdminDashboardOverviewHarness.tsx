'use client';
import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { AdminDashboardOverviewContent } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewMain';
import type { DashboardViewState } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewMain';
import type { DashboardLocale } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewStatCards';
import { ADMIN_DASHBOARD_OVERVIEW_TEST_MONTH, ADMIN_DASHBOARD_OVERVIEW_TEST_TENANT } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/fixtures/admin_dashboard_overview.fixtures';
import { ADMIN_DASHBOARD_OVERVIEW_SCENARIOS } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/scenarios/admin_dashboard_overview.scenarios';
import type { AdminDashboardOverviewScenario } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/scenarios/admin_dashboard_overview.scenarios';
import { AdminDashboardOverviewMockError } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/handlers/admin_dashboard_overview.handlers';
import type { AdminDashboardOverviewPropertySelection, AdminDashboardOverviewRequest } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';
import type { DashboardHarnessTransport } from './bootstrap';

export const dashboardHarnessAllRequest: AdminDashboardOverviewRequest = { tenant: ADMIN_DASHBOARD_OVERVIEW_TEST_TENANT, month: ADMIN_DASHBOARD_OVERVIEW_TEST_MONTH, selection: { kind: 'all' } };
export function dashboardHarnessErrorState(error: unknown): DashboardViewState {
  if (error instanceof AdminDashboardOverviewMockError) {
    if (error.statusCode === 401) return { status: 'unauthorized' };
    if (error.statusCode === 403) return { status: 'forbidden' };
    if (error.statusCode === 504) return { status: 'timeout' };
  }
  return { status: 'error' };
}
function FixtureView({ transport, scenario, locale, selection, onSelectionChange }: {
  transport: DashboardHarnessTransport; scenario: AdminDashboardOverviewScenario; locale: DashboardLocale;
  selection: AdminDashboardOverviewPropertySelection; onSelectionChange: (s: AdminDashboardOverviewPropertySelection) => void;
}) {
  const request = { ...dashboardHarnessAllRequest, selection };
  const all = useQuery(transport.options(dashboardHarnessAllRequest, scenario));
  const selected = useQuery(transport.options(request, scenario));
  let state: DashboardViewState;
  if (all.isFetching || selected.isFetching || all.isPending || selected.isPending) state = { status: 'loading' };
  else if (all.isError || selected.isError) state = dashboardHarnessErrorState(all.error ?? selected.error);
  else if (!all.data || !selected.data) state = { status: 'empty', request };
  else state = { status: 'ready', request, consolidated: all.data, selected: selected.data };
  return <AdminDashboardOverviewContent state={state} locale={locale} onSelectionChange={onSelectionChange}
    onRetry={() => { void all.refetch(); if (selection.kind !== 'all') void selected.refetch(); }} />;
}
/** Synthetic fixture identity only, not a session or authentication provider. Dedicated client avoids host cache. */
export function AdminDashboardOverviewHarness({ transport, initialScenario = 'ACTIVE_RECORDS' }: {
  transport: DashboardHarnessTransport; initialScenario?: AdminDashboardOverviewScenario;
}) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 0, gcTime: 0, refetchOnWindowFocus: false, refetchOnReconnect: false } } }));
  const [scenario, setScenario] = useState(initialScenario);
  const [locale, setLocale] = useState<DashboardLocale>('en');
  const [selection, setSelection] = useState<AdminDashboardOverviewPropertySelection>({ kind: 'all' });
  return <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="dashboard-test-theme">
    <QueryClientProvider client={client}>
      <div className="min-w-0 space-y-4 bg-page p-4 text-primary-text">
        <p role="note">Isolated test fixtures only — no authenticated session</p>
        <div className="flex flex-wrap gap-3">
          <label>Test scenario <select className="border border-border bg-input p-2" value={scenario} onChange={e => {
            const next = e.currentTarget.value; if (Object.hasOwn(ADMIN_DASHBOARD_OVERVIEW_SCENARIOS, next)) setScenario(next as AdminDashboardOverviewScenario);
          }}>{Object.keys(ADMIN_DASHBOARD_OVERVIEW_SCENARIOS).map(s => <option key={s} value={s}>{s}</option>)}</select></label>
          <label>Test language <select className="border border-border bg-input p-2" value={locale} onChange={e => setLocale(e.currentTarget.value === 'hi' ? 'hi' : 'en')}><option value="en">English</option><option value="hi">हिन्दी</option></select></label>
        </div>
        <FixtureView key={scenario} transport={transport} scenario={scenario} locale={locale} selection={selection} onSelectionChange={setSelection}/>
      </div>
    </QueryClientProvider>
  </ThemeProvider>;
}
