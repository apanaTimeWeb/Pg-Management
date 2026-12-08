/** MSW test harness ONLY. Never import from production pages/hooks/API. Reserved .invalid origin. */
import { delay, http, HttpResponse } from 'msw';
import { ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/api/admin_dashboard_overview.query_keys';
import { adminDashboardOverviewRequestSchema, adminDashboardOverviewSameRequest, parseAdminDashboardOverviewEnvelope } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/schemas/admin_dashboard_overview.schemas';
import { createAdminDashboardOverviewFixture } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/fixtures/admin_dashboard_overview.fixtures';
import { createAdminDashboardOverviewScenario } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/scenarios/admin_dashboard_overview.scenarios';
import type { AdminDashboardOverviewScenario } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/scenarios/admin_dashboard_overview.scenarios';
import type { AdminDashboardOverviewRequest } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';

const MOCK_URL = 'https://dashboard-overview.test.invalid/read-model';
function validatedTestRequest(input: AdminDashboardOverviewRequest): AdminDashboardOverviewRequest {
  const request = adminDashboardOverviewRequestSchema.parse(input);
  createAdminDashboardOverviewFixture(request); // reject every non-fixture tenant, property and month
  return request;
}
export function createAdminDashboardOverviewHandlers(scenario: AdminDashboardOverviewScenario, scope: AdminDashboardOverviewRequest) {
  const expected = validatedTestRequest(scope);
  return [http.get(MOCK_URL, async ({ request }) => {
    const raw = new URL(request.url).searchParams.get('fixtureRequest');
    let matches = false;
    try {
      const candidate: unknown = raw === null ? null : JSON.parse(raw);
      const parsed = adminDashboardOverviewRequestSchema.safeParse(candidate);
      matches = parsed.success && adminDashboardOverviewSameRequest(parsed.data, expected);
    } catch { /* malformed fixture request denies */ }
    if (!matches) return HttpResponse.json({ success: false, requestId: 'fixture-scope-denied',
      message: 'Fixture scope denied', data: null, errorCode: 'FORBIDDEN_403', statusCode: 403 }, { status: 403 });
    const result = createAdminDashboardOverviewScenario(scenario, expected);
    if (result.delayMs) await delay(result.delayMs);
    return HttpResponse.json(result.envelope, { status: result.status });
  })];
}
export class AdminDashboardOverviewMockError extends Error {
  constructor(readonly statusCode: number, readonly errorCode: string) { super(errorCode); this.name = 'AdminDashboardOverviewMockError'; }
}
/** Explicit harness transport injection. No default fetch, credentials or production fallback. */
export function adminDashboardOverviewMockQueryOptions(scope: AdminDashboardOverviewRequest, scenario: AdminDashboardOverviewScenario, testFetch: typeof fetch) {
  const expected = validatedTestRequest(scope);
  return { queryKey: [...ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS.overview(expected, 'test'), scenario] as const,
    retry: false as const, queryFn: async ({ signal }: { signal: AbortSignal }) => {
      const url = new URL(MOCK_URL);
      url.searchParams.set('fixtureRequest', JSON.stringify(expected));
      const response = await testFetch(url, { signal, credentials: 'omit', redirect: 'error', cache: 'no-store' });
      const envelope = parseAdminDashboardOverviewEnvelope(await response.json(), expected);
      if (!envelope.success) {
        if (response.status !== envelope.statusCode) throw new Error('Mock status mismatch');
        throw new AdminDashboardOverviewMockError(envelope.statusCode, envelope.errorCode);
      }
      if (!response.ok) throw new Error('Mock status mismatch');
      return envelope.data[0] ?? null;
    },
  };
}
