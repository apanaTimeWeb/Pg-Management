import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AdminDashboardOverviewHarness, dashboardHarnessAllRequest } from './harness/AdminDashboardOverviewHarness';
import { createDashboardHarnessTransport } from './harness/bootstrap';
import { AdminDashboardOverviewContent, AdminDashboardOverviewMain } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewMain';
import { dashboardFormatters } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewStatCards';
import { createAdminDashboardOverviewFixture } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/fixtures/admin_dashboard_overview.fixtures';
import { createAdminDashboardOverviewHandlers, adminDashboardOverviewMockQueryOptions } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/handlers/admin_dashboard_overview.handlers';
import { adminDashboardOverviewSnapshotSchema, parseAdminDashboardOverviewEnvelope } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/schemas/admin_dashboard_overview.schemas';
import { createAdminDashboardOverviewScenario } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/scenarios/admin_dashboard_overview.scenarios';
import { ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/api/admin_dashboard_overview.query_keys';
import { getAdminDashboardOverview } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/api/admin_dashboard_overview.api';
import en from '@/app/frontend_admin/admin_dashboard/dashboard_overview/locales/admin_dashboard_overview_en.json';
import hi from '@/app/frontend_admin/admin_dashboard/dashboard_overview/locales/admin_dashboard_overview_hi.json';
import type { AdminDashboardOverviewRequest } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';
import type { AdminDashboardOverviewScenario } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/scenarios/admin_dashboard_overview.scenarios';

const server = setupServer();
let transport: ReturnType<typeof createDashboardHarnessTransport>;
const all = dashboardHarnessAllRequest;
const a: AdminDashboardOverviewRequest = { ...all, selection: { kind: 'property', propertyId: 'fixture-property-1' } };
const b: AdminDashboardOverviewRequest = { ...all, selection: { kind: 'property', propertyId: 'fixture-property-2' } };
const money = dashboardFormatters('en').money;
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
beforeEach(() => { transport = createDashboardHarnessTransport(server, (...args) => globalThis.fetch(...args)); });
afterEach(async () => { cleanup(); await transport.close(); server.resetHandlers(); });
afterAll(() => server.close());
function mount(scenario: AdminDashboardOverviewScenario = 'ACTIVE_RECORDS') { return render(<AdminDashboardOverviewHarness transport={transport} initialScenario={scenario}/>); }
const chooseScenario = (value: AdminDashboardOverviewScenario) => fireEvent.change(screen.getByLabelText('Test scenario'), { target: { value } });
const chooseProperty = (value: string) => fireEvent.change(screen.getByLabelText(en.propertyScope), { target: { value } });
const waitText = (text: string, timeout = 5000) => screen.findByText(text, {}, { timeout });

describe('Dashboard isolated real MSW / React behavior', () => {
  it('populated: both views, property changes, consolidated finances, disabled actions, Hindi', async () => {
    mount(); await waitText(en.admissionPipeline);
    expect(screen.getAllByText(money(49000)).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: new RegExp(en.newAdmission) })).toHaveProperty('disabled', true);
    chooseProperty('property:fixture-property-1'); await waitText(en.admissionPipeline);
    expect(screen.getAllByText(money(34000)).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: en.executive }));
    expect(screen.getByText(en.expenseBreakdown)).toBeTruthy();
    expect(screen.getAllByText(money(-56500)).length).toBeGreaterThan(0);
    chooseProperty('property:fixture-property-2'); await waitText(en.operationalView);
    expect(screen.getAllByText(money(11000)).length).toBeGreaterThan(0);
    expect(screen.getAllByText(money(-56500)).length).toBeGreaterThan(0);
    chooseProperty('all'); await waitText(en.operationalView);
    fireEvent.change(screen.getByLabelText('Test language'), { target: { value: 'hi' } });
    expect(await waitText(hi.operationalView)).toBeTruthy();
  });
  it('empty: no stale previous data; scoped back-to-all works', async () => {
    mount(); await waitText(en.admissionPipeline); chooseProperty('property:fixture-property-1'); await waitText(en.admissionPipeline);
    chooseScenario('EMPTY_DATA'); await waitText(en.emptyTitle);
    expect(screen.queryByText(en.activeStudents)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: en.backAll }));
    await waitFor(() => expect(screen.getByRole('button', { name: new RegExp(en.createProperty) })).toHaveProperty('disabled', true));
  });
  it('500 retry makes another real intercepted request; recovery uses active scenario', async () => {
    let count = 0;
    const listener = () => { count++; }; server.events.on('request:match', listener);
    try { mount('SERVER_500_ERROR'); await waitText(en.errorTitle); const first = count;
      fireEvent.click(screen.getByRole('button', { name: en.retry }));
      await waitFor(() => expect(count).toBeGreaterThan(first)); await waitText(en.errorTitle);
      chooseScenario('ACTIVE_RECORDS'); await waitText(en.admissionPipeline);
    } finally { server.events.removeListener('request:match', listener); }
  });
  it('real 15-second timeout exposes loading then retry; scenario recovery', async () => {
    mount('NETWORK_TIMEOUT'); expect(screen.getByText(en.loading)).toBeTruthy();
    await waitText(en.timeoutTitle, 22000); expect(screen.getByRole('button', { name: en.retry })).toBeTruthy();
    chooseScenario('ACTIVE_RECORDS'); await waitText(en.admissionPipeline);
  }, 30000);
  it.each([['UNAUTHORIZED_401', en.sessionTitle], ['FORBIDDEN_403', en.permissionTitle]] as const)('%s removes data and does not offer fake login', async (scenario, title) => {
    mount(); await waitText(en.admissionPipeline); chooseScenario(scenario); await waitText(title);
    expect(screen.queryByText(en.activeStudents)).toBeNull(); expect(screen.queryByRole('link')).toBeNull();
  });
  it('serial transport allows two different exact scopes and rejects a foreign fixture tenant', async () => {
    const signal = new AbortController().signal;
    const result = await Promise.all([transport.options(a,'ACTIVE_RECORDS').queryFn({ signal }), transport.options(b,'ACTIVE_RECORDS').queryFn({ signal })]);
    expect(result.map(s => s?.metrics.totalBeds)).toEqual([10,5]);
    expect(() => transport.options({ ...a, tenant: { ...a.tenant, tenantId: 'foreign' } }, 'ACTIVE_RECORDS')).toThrow();
    server.resetHandlers(...createAdminDashboardOverviewHandlers('ACTIVE_RECORDS', a));
    const mismatch = adminDashboardOverviewMockQueryOptions(b, 'ACTIVE_RECORDS', (...args) => globalThis.fetch(...args));
    await expect(mismatch.queryFn({signal})).rejects.toMatchObject({statusCode:403});
  });
});

describe('Contract and presentation regression', () => {
  it('actual Zod schema accepts fixture and rejects bad counts and foreign response', () => {
    const fixture = createAdminDashboardOverviewFixture(a);
    expect(adminDashboardOverviewSnapshotSchema.safeParse(fixture).success).toBe(true);
    expect(adminDashboardOverviewSnapshotSchema.safeParse({...fixture, metrics:{...fixture.metrics,occupiedBeds:999}}).success).toBe(false);
    expect(() => parseAdminDashboardOverviewEnvelope(createAdminDashboardOverviewScenario('ACTIVE_RECORDS',a).envelope,b)).toThrow();
  });
  it('partial data distinguishes zero and masks raw identity', () => {
    const s = createAdminDashboardOverviewFixture(a), g = createAdminDashboardOverviewFixture(all);
    const partial = {...s, admission:{...s.admission, activeStudents:0, recentAdmissionActivity:[{name:'PRIVATE TEST IDENTITY',detail:'Fixture detail',status:'pending'}]}};
    render(<AdminDashboardOverviewContent state={{status:'ready',request:a,selected:partial,consolidated:g}} locale="hi"/>);
    const label = screen.getByText(hi.activeStudents); expect(label.parentElement?.textContent).toContain('0');
    expect(screen.getAllByText(hi.masked).length).toBeGreaterThan(0); expect(screen.queryByText('PRIVATE TEST IDENTITY')).toBeNull();
    expect(screen.getAllByText('—').length).toBeGreaterThan(0);
    expect(within(screen.getByRole('group',{name:hi.viewLabel})).getByRole('button',{name:hi.overview})).toBeTruthy();
  });
  it('mismatched property snapshot denies even when props contain populated data', () => {
    render(<AdminDashboardOverviewContent state={{status:'ready',request:b,selected:createAdminDashboardOverviewFixture(a),consolidated:createAdminDashboardOverviewFixture(all)}}/>);
    expect(screen.getByText(en.permissionTitle)).toBeTruthy(); expect(screen.queryByText(en.activeStudents)).toBeNull();
  });
  it('production remains blocked even when cache poisoned; direct API rejects', async () => {
    const client = new QueryClient(); client.setQueryData(ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS.blocked, createAdminDashboardOverviewFixture(all));
    render(<QueryClientProvider client={client}><AdminDashboardOverviewMain/></QueryClientProvider>);
    expect(screen.getByText(en.blockedTitle)).toBeTruthy(); expect(screen.queryByText(en.activeStudents)).toBeNull();
    await expect(getAdminDashboardOverview(all)).rejects.toMatchObject({code:'CONTRACT_MISSING'}); client.clear();
  });
});
