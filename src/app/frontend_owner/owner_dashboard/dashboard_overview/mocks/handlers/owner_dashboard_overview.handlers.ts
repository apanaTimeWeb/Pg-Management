/** TEST ONLY. Reserved .invalid origin, explicit transport injection, no production fallback. */
import { delay, http, HttpResponse } from 'msw';
import type { OwnerDashboardOverviewFixtureRequest } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/types/owner_dashboard_overview.types';
import { ownerDashboardOverviewFixtureRequestSchema, ownerDashboardOverviewSameFixtureRequest, parseOwnerDashboardOverviewFixtureEnvelope } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/schemas/owner_dashboard_overview.schemas';
import { ownerDashboardOverviewFixtureRequest } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/fixtures/owner_dashboard_overview.fixtures';
import { createOwnerDashboardOverviewScenario } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/scenarios/owner_dashboard_overview.scenarios';
import type { OwnerDashboardOverviewScenario } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/scenarios/owner_dashboard_overview.scenarios';

const MOCK_URL = 'https://owner-dashboard-overview.test.invalid/read-model';
function failure(statusCode: number, errorCode: string) {
  return HttpResponse.json({ success: false, requestId: 'fixture-denied', message: 'Test request denied', data: null, errorCode, statusCode }, { status: statusCode });
}
export function createOwnerDashboardOverviewHandlers(scenario: OwnerDashboardOverviewScenario, scope: OwnerDashboardOverviewFixtureRequest) {
  const expected = ownerDashboardOverviewFixtureRequest(scope);
  return [http.get(MOCK_URL, async ({ request }) => {
    const url = new URL(request.url);
    const args = url.searchParams.getAll('fixtureRequest');
    let matches = false;
    try {
      const parsed = ownerDashboardOverviewFixtureRequestSchema.safeParse(args.length === 1 ? JSON.parse(args[0]!) : null);
      matches = parsed.success && [...url.searchParams.keys()].length === 1 && ownerDashboardOverviewSameFixtureRequest(parsed.data, expected);
    } catch { /* malformed or foreign requests deny */ }
    if (!matches) return failure(403, 'FORBIDDEN_403');
    const result = createOwnerDashboardOverviewScenario(scenario, expected);
    if (result.delayMs) await delay(result.delayMs);
    return HttpResponse.json(result.envelope, { status: result.status });
  }), http.all(MOCK_URL, () => failure(405, 'METHOD_NOT_ALLOWED'))];
}
export class OwnerDashboardOverviewMockError extends Error {
  constructor(readonly statusCode: number, readonly errorCode: string) { super(errorCode); this.name = 'OwnerDashboardOverviewMockError'; }
}
/** Use only from PF-006 isolated harness with an active interceptor; keys never share production cache. */
export function ownerDashboardOverviewMockQueryOptions(input: OwnerDashboardOverviewFixtureRequest, scenario: OwnerDashboardOverviewScenario, testFetch: typeof fetch) {
  const expected = ownerDashboardOverviewFixtureRequest(input);
  return { queryKey: ['owner', 'dashboard_overview', 'test', expected.scope.tenantId, expected.scope.branchId, expected.scope.userId, expected.scope.ownerId, expected.selection, scenario] as const,
    retry: false as const, queryFn: async ({ signal }: { signal: AbortSignal }) => {
      if (signal.aborted) throw signal.reason ?? new Error('Fixture request aborted');
      const url = new URL(MOCK_URL);
      url.searchParams.set('fixtureRequest', JSON.stringify(expected));
      const response = await testFetch(url, { method: 'GET', signal, credentials: 'omit', redirect: 'error', cache: 'no-store' });
      const data = parseOwnerDashboardOverviewFixtureEnvelope(await response.json(), expected);
      if (signal.aborted) throw signal.reason ?? new Error('Fixture request aborted');
      if (!data.success) {
        if (data.statusCode !== response.status || response.ok) throw new Error('Mock status mismatch');
        throw new OwnerDashboardOverviewMockError(data.statusCode, data.errorCode);
      }
      if (response.status !== 200 || !response.ok) throw new Error('Mock status mismatch');
      return data.data.metrics;
    },
  };
}
