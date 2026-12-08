import type { OwnerDashboardOverviewFixtureEnvelope, OwnerDashboardOverviewFixtureRequest } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/types/owner_dashboard_overview.types';
import { createOwnerDashboardOverviewFixture, ownerDashboardOverviewFixtureRequest } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/fixtures/owner_dashboard_overview.fixtures';

export const OWNER_DASHBOARD_OVERVIEW_SCENARIOS = {
  ACTIVE_RECORDS: { status: 200, delayMs: 0 }, EMPTY_DATA: { status: 200, delayMs: 0 },
  SERVER_500_ERROR: { status: 500, delayMs: 0 }, NETWORK_TIMEOUT: { status: 504, delayMs: 15000 },
  UNAUTHORIZED_401: { status: 401, delayMs: 0 }, FORBIDDEN_403: { status: 403, delayMs: 0 },
} as const;
export type OwnerDashboardOverviewScenario = keyof typeof OWNER_DASHBOARD_OVERVIEW_SCENARIOS;
export function createOwnerDashboardOverviewScenario(scenario: OwnerDashboardOverviewScenario, input: OwnerDashboardOverviewFixtureRequest) {
  const request = ownerDashboardOverviewFixtureRequest(input);
  const config = OWNER_DASHBOARD_OVERVIEW_SCENARIOS[scenario];
  if (!Object.prototype.hasOwnProperty.call(OWNER_DASHBOARD_OVERVIEW_SCENARIOS, scenario)) throw new Error('Unknown fixture scenario');
  const requestId = `fixture-owner-dashboard-${scenario}`;
  const envelope: OwnerDashboardOverviewFixtureEnvelope = scenario === 'ACTIVE_RECORDS' || scenario === 'EMPTY_DATA'
    ? { success: true, requestId, message: 'Test fixture', data: scenario === 'ACTIVE_RECORDS' ? createOwnerDashboardOverviewFixture(request) : { request, metrics: null } }
    : { success: false, requestId, message: 'Simulated dashboard failure', data: null, errorCode: scenario, statusCode: config.status };
  return { ...config, envelope };
}
