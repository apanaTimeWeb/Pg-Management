/** Canonical Reports route; no external API endpoint inferred. */
export const MANAGER_DASHBOARD_REPORTS_URL = '/frontend_manager/manager_dashboard/dashboard_reports' as const;

export const MANAGER_DASHBOARD_REPORTS_ROUTES = { root: MANAGER_DASHBOARD_REPORTS_URL } as const;
// No verified module-owned HTTP endpoints; existing synchronous/mock services unchanged.
export const MANAGER_DASHBOARD_REPORTS_API = {} as const;
