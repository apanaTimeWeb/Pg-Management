'use client';
/** TEST ONLY. Host alias mapping: OwnerPropertyContext, OwnerSession and OwnerDashboard
 * resolve to bootstrap.ts in a disposable runner; next/link resolves to its default export. No production route is registered.
 * Never mount this harness against the real browser-storage service or authentication.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
// Exact legacy aliases are inspected only to ensure the disposable runner replaced them.
import { useOwnerPropertyContext as hostContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { getSession as hostSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { dashboardApi as hostApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerDashboard';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { OwnerDashboardOverviewMain } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/components/OwnerDashboardOverviewMain';
import { OwnerDashboardOverviewExecutiveView } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/components/OwnerDashboardOverviewExecutiveView';
import { OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/fixtures/owner_dashboard_overview.fixtures';
import { OWNER_DASHBOARD_OVERVIEW_SCENARIOS } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/scenarios/owner_dashboard_overview.scenarios';
import type { OwnerDashboardOverviewScenario } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/scenarios/owner_dashboard_overview.scenarios';
import { OwnerDashboardOverviewMockError, ownerDashboardOverviewMockQueryOptions } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/handlers/owner_dashboard_overview.handlers';
import en from '@/app/frontend_owner/owner_dashboard/dashboard_overview/locales/owner_dashboard_overview_en.json';
import hi from '@/app/frontend_owner/owner_dashboard/dashboard_overview/locales/owner_dashboard_overview_hi.json';
import TestLink, { acquireOwnerDashboardOverviewTestLease, OwnerDashboardOverviewTestPropertyContext, readOwnerDashboardOverviewTestSnapshot, useOwnerPropertyContext, getSession, dashboardApi } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/bootstrap';
import type { OwnerDashboardOverviewTestGroup, OwnerDashboardOverviewTestSnapshot, OwnerDashboardOverviewTestTransport } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/bootstrap';

type Experience = 'operational' | 'executive';
// Lease acquisition is in an effect, not render. Keyed scope transitions unmount the old child first.
function BoundSource({ snapshot, experience }: { snapshot: OwnerDashboardOverviewTestSnapshot; experience: Experience }) {
  const [bound, setBound] = useState(false);
  const [failure, setFailure] = useState(false);
  const [selection, setSelection] = useState('all');
  useEffect(() => {
    try {
      const release = acquireOwnerDashboardOverviewTestLease(snapshot);
      setBound(true);
      return release;
    } catch { setFailure(true); }
  }, [snapshot]);
  if (failure) return <p role="alert">Isolated adapter already in use.</p>;
  if (!bound) return <p role="status">Preparing fixture view…</p>;
  return <OwnerDashboardOverviewTestPropertyContext.Provider value={{ properties: snapshot.properties, selectedPropertyId: selection, loading: false }}>
    {experience === 'executive' && <label>Executive property<select value={selection} onChange={e => setSelection(e.target.value)}><option value="all">All Properties</option>{snapshot.properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>}
    <div data-testid="owner-dashboard-source" onClickCapture={e => {
      // Preserve link hrefs for assertions; never navigate out of the disposable host.
      if (e.target instanceof Element && e.target.closest('a')) e.preventDefault();
    }}>
      {experience === 'operational' ? <OwnerDashboardOverviewMain /> : <OwnerDashboardOverviewExecutiveView />}
    </div>
  </OwnerDashboardOverviewTestPropertyContext.Provider>;
}
function FixtureView({ transport, group, scenario, experience }: { transport: OwnerDashboardOverviewTestTransport; group: OwnerDashboardOverviewTestGroup; scenario: OwnerDashboardOverviewScenario; experience: Experience }) {
  const scope = OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES[group];
  // Include the PF-005 test key's complete identity and scenario. No production cache sharing.
  const key = ownerDashboardOverviewMockQueryOptions({ scope, selection: 'all' }, scenario, () => Promise.reject(new Error('Use isolated transport'))).queryKey;
  const query = useQuery({ queryKey: [...key, 'snapshot'], queryFn: ({ signal }) => readOwnerDashboardOverviewTestSnapshot(transport, group, scenario, signal), retry: false, staleTime: Infinity, refetchOnWindowFocus: false, refetchOnReconnect: false });
  if (query.isFetching || query.isPending) return <p role="status">Loading fixture dashboard…</p>;
  if (query.isError) {
    const code = query.error instanceof OwnerDashboardOverviewMockError ? query.error.statusCode : null;
    const message = code === 401 ? 'Fixture session unauthorized' : code === 403 ? 'Fixture access forbidden' : code === 504 ? 'Fixture request timed out' : 'Fixture dashboard unavailable';
    return <div role="alert"><p>{message}</p><button type="button" onClick={() => { void query.refetch(); }}>Retry fixture request</button></div>;
  }
  return <BoundSource key={`${group}:${scenario}:${query.dataUpdatedAt}`} snapshot={query.data} experience={experience} />;
}
function Controls({ transport }: { transport: OwnerDashboardOverviewTestTransport }) {
  const [group, setGroup] = useState<OwnerDashboardOverviewTestGroup>('a');
  const [scenario, setScenario] = useState<OwnerDashboardOverviewScenario>('ACTIVE_RECORDS');
  const [experience, setExperience] = useState<Experience>('operational');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const catalog = language === 'en' ? en : hi;
  return <div data-testid="owner-dashboard-pf006-harness" className={theme === 'dark' ? 'dark bg-page text-primary-text' : 'bg-page text-primary-text'}>
    <h1>Owner dashboard isolated test harness</h1>
    <p role="note">Synthetic fixture host only. Existing executive sample figures are not API data.</p>
    <div className="flex flex-wrap gap-4 p-3">
      <label>Fixture scope<select value={group} onChange={e => setGroup(e.target.value === 'b' ? 'b' : 'a')}><option value="a">A</option><option value="b">B</option></select></label>
      <label>Fixture scenario<select value={scenario} onChange={e => { const v = e.target.value; if (Object.hasOwn(OWNER_DASHBOARD_OVERVIEW_SCENARIOS, v)) setScenario(v as OwnerDashboardOverviewScenario); }}>{Object.keys(OWNER_DASHBOARD_OVERVIEW_SCENARIOS).map(s => <option key={s} value={s}>{s}</option>)}</select></label>
      <label>Dashboard experience<select value={experience} onChange={e => setExperience(e.target.value === 'executive' ? 'executive' : 'operational')}><option value="operational">Operational</option><option value="executive">Executive</option></select></label>
      <label>Catalog language<select value={language} onChange={e => setLanguage(e.target.value === 'hi' ? 'hi' : 'en')}><option value="en">English</option><option value="hi">Hindi</option></select></label>
      <label>Fixture theme<select value={theme} onChange={e => setTheme(e.target.value === 'dark' ? 'dark' : 'light')}><option value="light">Light</option><option value="dark">Dark</option></select></label>
    </div>
    <p data-testid="owner-dashboard-catalog" lang={language}>{catalog.dashboard} — catalog preview only</p>
    <FixtureView key={`${group}:${scenario}`} transport={transport} group={group} scenario={scenario} experience={experience} />
  </div>;
}
export function OwnerDashboardOverviewHarness({ transport }: { transport: OwnerDashboardOverviewTestTransport }) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } }));
  useEffect(() => () => { void client.cancelQueries(); client.clear(); }, [client]);
  if (!Object.is(hostContext, useOwnerPropertyContext) || !Object.is(hostSession, getSession) || !Object.is(hostApi, dashboardApi) || !Object.is(Link, TestLink)) return <p role="alert">Isolated host aliases not installed. Source will not mount.</p>;
  return <QueryClientProvider client={client}><Controls transport={transport} /></QueryClientProvider>;
}
