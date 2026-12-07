// Local fixture scenarios only; NOT HTTP/MSW responses or a backend contract.
// Do not register handlers until authoritative endpoint/envelope/permission contracts exist.
export const SUPERADMIN_DASHBOARD_OVERVIEW_PREVIEW_SCENARIOS = {
  ACTIVE_RECORDS: 'ACTIVE_RECORDS',
  EMPTY_DATA: 'EMPTY_DATA',
} as const;

export type SuperadminDashboardOverviewPreviewScenario = keyof typeof SUPERADMIN_DASHBOARD_OVERVIEW_PREVIEW_SCENARIOS;

/** Normalize the existing preview selector, not a network error or permission state. */
export function resolvePreviewScenario(value: string): SuperadminDashboardOverviewPreviewScenario {
  return value === SUPERADMIN_DASHBOARD_OVERVIEW_PREVIEW_SCENARIOS.EMPTY_DATA ? SUPERADMIN_DASHBOARD_OVERVIEW_PREVIEW_SCENARIOS.EMPTY_DATA : SUPERADMIN_DASHBOARD_OVERVIEW_PREVIEW_SCENARIOS.ACTIVE_RECORDS;
}
