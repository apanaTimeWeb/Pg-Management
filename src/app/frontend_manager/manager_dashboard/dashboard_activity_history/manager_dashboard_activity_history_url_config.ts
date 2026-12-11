/** Canonical Activity History route; no external API endpoint inferred. */
export const MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL = '/frontend_manager/manager_dashboard/dashboard_activity_history' as const;

export const MANAGER_DASHBOARD_ACTIVITY_HISTORY_ROUTES = { root: MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL } as const;
// No verified module-owned HTTP endpoints; existing synchronous/mock services unchanged.
export const MANAGER_DASHBOARD_ACTIVITY_HISTORY_API = {} as const;
