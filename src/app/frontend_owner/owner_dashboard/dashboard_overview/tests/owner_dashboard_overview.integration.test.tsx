/** Real dependency test specification. Run only in isolated Vitest worker. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { OwnerDashboardOverviewHarness } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/OwnerDashboardOverviewHarness';
import { acquireOwnerDashboardOverviewTestLease, createOwnerDashboardOverviewTestTransport, dashboardApi, getSession, OwnerDashboardOverviewTestPropertyContext, readOwnerDashboardOverviewTestSnapshot } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/bootstrap';
import type { OwnerDashboardOverviewTestTransport } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/bootstrap';
import { OwnerDashboardOverviewMain } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/components/OwnerDashboardOverviewMain';
import { OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES as scopes } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/fixtures/owner_dashboard_overview.fixtures';
import { createOwnerDashboardOverviewScenario } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/scenarios/owner_dashboard_overview.scenarios';
import { createOwnerDashboardOverviewHandlers, ownerDashboardOverviewMockQueryOptions } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/handlers/owner_dashboard_overview.handlers';
import en from '@/app/frontend_owner/owner_dashboard/dashboard_overview/locales/owner_dashboard_overview_en.json';
import hi from '@/app/frontend_owner/owner_dashboard/dashboard_overview/locales/owner_dashboard_overview_hi.json';

// Replace exactly the three legacy host imports, not the actual component or dashboard hook.
vi.mock('@/app/frontend_owner/owner_components/OwnerPropertyContext', async () => {
  const m = await import('@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/bootstrap'); return { useOwnerPropertyContext: m.useOwnerPropertyContext };
});
vi.mock('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession', async () => {
  const m = await import('@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/bootstrap'); return { getSession: m.getSession };
});
vi.mock('@/app/frontend_owner/owner_lib/owner_api/OwnerDashboard', async () => {
  const m = await import('@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/bootstrap'); return { dashboardApi: m.dashboardApi };
});
vi.mock('next/link', async () => ({ default: (await import('@/app/frontend_owner/owner_dashboard/dashboard_overview/tests/harness/bootstrap')).default }));
// Capture real chart props; this is NOT a test of ApexCharts drawing/layout.
vi.mock('next/dynamic', () => ({ default: () => ({ type, series, options }: { type: string; series: unknown; options: unknown }) => <output data-testid={`chart-${type}`}>{JSON.stringify({ series, options })}</output> }));

const A = { scope: scopes.a, selection: 'all' }, B = { scope: scopes.b, selection: 'all' };
const request = (selection: string) => ({ scope: scopes.a, selection });
const signal = () => new AbortController().signal;
const server = setupServer();
let transport: OwnerDashboardOverviewTestTransport;
let calls: number;
beforeEach(() => {
  calls = 0;
  server.listen({ onUnhandledRequest: 'error' });
  transport = createOwnerDashboardOverviewTestTransport({ use: (...h) => server.use(...h), resetHandlers: () => server.resetHandlers(), stop: () => server.close() }, (input, init) => { calls++; return fetch(input, init); });
});
afterEach(async () => { cleanup(); await transport.close(); });
const choose = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const source = () => within(screen.getByTestId('owner-dashboard-source'));
const ready = () => screen.findByRole('heading', { name: 'Business Health' });
const chart = (kind: string) => JSON.parse(screen.getByTestId(`chart-${kind}`).textContent ?? '') as { series: unknown; options: { xaxis?: { categories: string[] }; labels?: string[] } };

describe('Owner dashboard source preservation', () => {
  it('renders original operational UI, charts, global totals and selected property cards', async () => {
    render(<OwnerDashboardOverviewHarness transport={transport} />); await ready();
    expect(source().getByText('₹-56,500')).toBeInTheDocument();
    expect(source().getByText('7 / 10 Beds')).toBeInTheDocument();
    expect(source().getByText(/revenue trend is an estimate/)).toBeInTheDocument();
    expect(chart('donut').series).toEqual([58000, 3500, 30000, 14000]);
    expect(chart('area').options.xaxis?.categories).toEqual(['Jun','Jul','Aug']);
    expect(chart('area').series).toEqual([{ name:'Collected', data:[34000 * 0.8,34000 * 0.9,34000] }, { name:'Pending', data:[22000 * 1.2,22000 * 1.1,22000] }]);
    choose('Select property for operational metrics', 'fixture-owner-pg-a2');
    expect(source().getByText('3 / 5 Beds')).toBeInTheDocument();
    expect(chart('area').series).toEqual([{ name:'Collected', data:[15000 * 0.8,15000 * 0.9,15000] }, { name:'Pending', data:[11000 * 1.2,11000 * 1.1,11000] }]);
    expect(source().getByText('₹-56,500')).toBeInTheDocument();
    expect(source().getByRole('link',{name:'Add Student'})).toHaveAttribute('href','/frontend_owner/students/all');
  });
  it('renders original executive sample, property context and seven links', async () => {
    render(<OwnerDashboardOverviewHarness transport={transport} />); await ready();
    choose('Dashboard experience','executive');
    expect(source().getByRole('heading',{name:'All Properties'})).toBeInTheDocument();
    expect(source().getByText(/legacy sample data, not live business records/)).toBeInTheDocument();
    expect(source().getByText('450')).toBeInTheDocument();
    expect(source().getAllByRole('link')).toHaveLength(7);
    choose('Executive property','fixture-owner-pg-a2');
    expect(source().getByRole('heading',{name:'Fixture PG A2'})).toBeInTheDocument();
    expect(source().getByText('120')).toBeInTheDocument(); // existing property-specific sample, not API data
  });
  it('switches scope without rendering prior metrics, recovers property selection', async () => {
    render(<OwnerDashboardOverviewHarness transport={transport} />); await ready();
    choose('Select property for operational metrics','fixture-owner-pg-a2');
    choose('Fixture scope','b');
    expect(screen.queryByText('₹-56,500')).not.toBeInTheDocument();
    expect(await screen.findByText('All clear!')).toBeInTheDocument();
    expect(source().getByText('₹3,700')).toBeInTheDocument();
    expect(source().getByRole('combobox',{name:'Select property for operational metrics'})).toHaveValue('fixture-owner-pg-b1');
    expect(screen.queryByRole('option',{name:'Fixture PG A2'})).not.toBeInTheDocument();
  });
  it('preserves empty CTA and its corrected existing URL', async () => {
    render(<OwnerDashboardOverviewHarness transport={transport} />); await ready();
    choose('Fixture scenario','EMPTY_DATA');
    expect(await screen.findByRole('heading',{name:'Welcome to SmartPG!'})).toBeInTheDocument();
    expect(source().getByRole('link',{name:/Create your first PG/})).toHaveAttribute('href','/frontend_owner/owner_properties/owner_create');
  });
  it('actual main loading and absent-session branches do not read metrics', () => {
    const provider = (loading: boolean) => <OwnerDashboardOverviewTestPropertyContext.Provider value={{properties:[],selectedPropertyId:'all',loading}}><OwnerDashboardOverviewMain /></OwnerDashboardOverviewTestPropertyContext.Provider>;
    const {rerender} = render(provider(true));
    expect(screen.getByRole('status')).toHaveTextContent('Loading dashboard');
    rerender(provider(false)); expect(screen.getByRole('alert')).toHaveTextContent('Owner session is required');
    expect(calls).toBe(0);
  });
  it.each([['SERVER_500_ERROR','Fixture dashboard unavailable'],['UNAUTHORIZED_401','Fixture session unauthorized'],['FORBIDDEN_403','Fixture access forbidden']] as const)('withholds source on %s', async (scenario,message) => {
    render(<OwnerDashboardOverviewHarness transport={transport} />); await ready();
    choose('Fixture scenario',scenario); expect(await screen.findByRole('alert')).toHaveTextContent(message);
    expect(screen.queryByTestId('owner-dashboard-source')).not.toBeInTheDocument();
    const before = calls; fireEvent.click(screen.getByRole('button',{name:'Retry fixture request'}));
    await waitFor(() => expect(calls).toBeGreaterThan(before));
    expect(await screen.findByRole('alert')).toHaveTextContent(message);
    choose('Fixture scenario','ACTIVE_RECORDS'); await ready();
  });
  it('shows pending state then delayed 504; can recover', async () => {
    render(<OwnerDashboardOverviewHarness transport={transport} />); await ready();
    choose('Fixture scenario','NETWORK_TIMEOUT'); expect(screen.getByRole('status')).toHaveTextContent('Loading fixture');
    expect(await screen.findByRole('alert',{}, { timeout:20000 })).toHaveTextContent('Fixture request timed out');
    choose('Fixture scenario','ACTIVE_RECORDS'); await ready();
  },25000);
  it('cancels stale delayed request on scenario change and restores current data', async () => {
    render(<OwnerDashboardOverviewHarness transport={transport} />); await ready();
    const before = calls; choose('Fixture scenario','NETWORK_TIMEOUT'); await waitFor(() => expect(calls).toBeGreaterThan(before));
    choose('Fixture scope','b'); choose('Fixture scenario','ACTIVE_RECORDS');
    expect(await screen.findByText('All clear!',{}, { timeout:20000 })).toBeInTheDocument();
    expect(screen.queryByText('₹-56,500')).not.toBeInTheDocument();
  },25000);
  it('catalog parity and language preview, not production translation', async () => {
    render(<OwnerDashboardOverviewHarness transport={transport} />); await ready();
    expect(Object.keys(en).sort()).toEqual(Object.keys(hi).sort());
    for(const key of Object.keys(en) as (keyof typeof en)[]) expect((en[key].match(/\{\w+\}/g)??[]).sort()).toEqual((hi[key].match(/\{\w+\}/g)??[]).sort());
    choose('Catalog language','hi'); expect(screen.getByTestId('owner-dashboard-catalog')).toHaveTextContent(hi.dashboard);
    expect(screen.getByTestId('owner-dashboard-catalog')).toHaveAttribute('lang','hi');
    expect(source().getByRole('heading',{name:'Business Health'})).toBeInTheDocument();
  });
});

describe('isolated request and adapter contracts', () => {
  it('serializes different scope/property reads and recovers after rejection', async () => {
    const [a,b,p] = await Promise.all([transport.read(A,'ACTIVE_RECORDS',signal()),transport.read(B,'ACTIVE_RECORDS',signal()),transport.read(request('fixture-owner-pg-a2'),'ACTIVE_RECORDS',signal())]);
    expect([a?.netProfit,b?.netProfit,p?.netProfit]).toEqual([-56500,3700,-20500]);
    await expect(transport.read(A,'SERVER_500_ERROR',signal())).rejects.toMatchObject({statusCode:500});
    await expect(transport.read(B,'ACTIVE_RECORDS',signal())).resolves.toMatchObject({netProfit:3700});
  });
  it('denies every changed scope dimension, foreign property, and aborted input', async () => {
    for(const key of Object.keys(A.scope) as (keyof typeof A.scope)[]) await expect(transport.read({...A,scope:{...A.scope,[key]:'foreign'}},'ACTIVE_RECORDS',signal())).rejects.toThrow();
    await expect(transport.read(request('fixture-owner-pg-b1'),'ACTIVE_RECORDS',signal())).rejects.toThrow();
    const controller = new AbortController(); controller.abort(); const before = calls;
    await expect(transport.read(A,'ACTIVE_RECORDS',controller.signal)).rejects.toThrow(); expect(calls).toBe(before);
  });
  it('real MSW handler denies foreign scope, duplicate query and non-GET', async () => {
    server.use(...createOwnerDashboardOverviewHandlers('ACTIVE_RECORDS',A));
    const url = new URL('https://owner-dashboard-overview.test.invalid/read-model');
    url.searchParams.set('fixtureRequest',JSON.stringify(B)); expect((await fetch(url)).status).toBe(403);
    url.searchParams.set('fixtureRequest',JSON.stringify(A)); url.searchParams.append('fixtureRequest',JSON.stringify(A)); expect((await fetch(url)).status).toBe(403);
    expect((await fetch(url,{method:'POST'})).status).toBe(405);
  });
  it('rejects malformed, foreign and status-mismatched envelopes through actual queryFn', async () => {
    const good = createOwnerDashboardOverviewScenario('ACTIVE_RECORDS',A).envelope;
    const foreign = createOwnerDashboardOverviewScenario('ACTIVE_RECORDS',B).envelope;
    for(const [body,status] of [[foreign,200],[{...good,extra:true},200],[good,500]] as const) {
      const options = ownerDashboardOverviewMockQueryOptions(A,'ACTIVE_RECORDS',async () => new Response(JSON.stringify(body),{status}));
      await expect(options.queryFn({signal:signal()})).rejects.toThrow();
    }
    expect(ownerDashboardOverviewMockQueryOptions(A,'ACTIVE_RECORDS',fetch).queryKey).not.toEqual(ownerDashboardOverviewMockQueryOptions(B,'ACTIVE_RECORDS',fetch).queryKey);
  });
  it('lease cannot overlap and refuses owner/selection mismatch; release clears identity', async () => {
    const a = await readOwnerDashboardOverviewTestSnapshot(transport,'a','ACTIVE_RECORDS',signal());
    const b = await readOwnerDashboardOverviewTestSnapshot(transport,'b','ACTIVE_RECORDS',signal());
    const release = acquireOwnerDashboardOverviewTestLease(a);
    try { expect(getSession()?.id).toBe(scopes.a.ownerId); expect(() => acquireOwnerDashboardOverviewTestLease(b)).toThrow();
      expect(() => dashboardApi.getOwnerMetrics(scopes.b.ownerId,'all')).toThrow();
      expect(() => dashboardApi.getOwnerMetrics(scopes.a.ownerId,'fixture-owner-pg-b1')).toThrow();
    } finally { release(); }
    expect(getSession()).toBeNull(); const second = acquireOwnerDashboardOverviewTestLease(b);
    try { expect(dashboardApi.getOwnerMetrics(scopes.b.ownerId,'all').netProfit).toBe(3700); } finally { second(); }
  });
  it('close rejects later work and is idempotent', async () => {
    const pending = transport.read(A,'ACTIVE_RECORDS',signal()); const end = transport.close();
    await expect(pending).resolves.toMatchObject({netProfit:-56500}); await end;
    expect(transport.close()).toBe(end); await expect(transport.read(A,'ACTIVE_RECORDS',signal())).rejects.toThrow('closed');
  });
});
