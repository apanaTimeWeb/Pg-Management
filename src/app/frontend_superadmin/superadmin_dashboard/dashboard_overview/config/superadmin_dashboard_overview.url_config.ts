// RESPONSIBILITY: Verified superadmin_dashboard navigation contract; no invented API routes.
export const SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES = {
  "root": "/frontend_superadmin/superadmin_dashboard",
  "screen": "/frontend_superadmin/superadmin_dashboard/dashboard_overview",
  "owners": "/frontend_superadmin/superadmin_owners/owners_directory",
  "ownerRequests": "/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=pending"
} as const;
export const SUPERADMIN_DASHBOARD_NAV_ROUTES = SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES;
export const SUPERADMIN_DASHBOARD_URL = SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.root;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_DASHBOARD_OVERVIEW_API = {} as const;
