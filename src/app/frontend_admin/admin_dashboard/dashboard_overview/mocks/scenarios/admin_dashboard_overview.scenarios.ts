import type { AdminDashboardOverviewEnvelope, AdminDashboardOverviewRequest } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';
import { createAdminDashboardOverviewFixture } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/fixtures/admin_dashboard_overview.fixtures';

export const ADMIN_DASHBOARD_OVERVIEW_SCENARIOS = {
  ACTIVE_RECORDS: { status: 200, delayMs: 0 }, EMPTY_DATA: { status: 200, delayMs: 0 },
  SERVER_500_ERROR: { status: 500, delayMs: 0 }, NETWORK_TIMEOUT: { status: 504, delayMs: 15000 },
  UNAUTHORIZED_401: { status: 401, delayMs: 0 }, FORBIDDEN_403: { status: 403, delayMs: 0 },
} as const;
export type AdminDashboardOverviewScenario = keyof typeof ADMIN_DASHBOARD_OVERVIEW_SCENARIOS;
export function createAdminDashboardOverviewScenario(scenario: AdminDashboardOverviewScenario, request: AdminDashboardOverviewRequest) {
  const fixture = createAdminDashboardOverviewFixture(request); // all scenarios validate fixture scope
  const config = ADMIN_DASHBOARD_OVERVIEW_SCENARIOS[scenario];
  const requestId = `fixture-dashboard-${scenario}`;
  let envelope: AdminDashboardOverviewEnvelope;
  if (scenario === 'ACTIVE_RECORDS' || scenario === 'EMPTY_DATA') {
    const data = scenario === 'ACTIVE_RECORDS' ? [fixture] : [];
    envelope = { success: true, requestId, message: 'Test fixture', data, meta: { total: data.length, request } };
  } else {
    envelope = { success: false, requestId, message: 'Simulated dashboard failure', data: null,
      errorCode: scenario, statusCode: config.status };
  }
  return { ...config, envelope };
}
