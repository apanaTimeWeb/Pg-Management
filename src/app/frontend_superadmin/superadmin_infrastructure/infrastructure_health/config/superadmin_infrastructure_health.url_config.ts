// RESPONSIBILITY: Verified superadmin_infrastructure navigation contract; no invented API routes.
export const SUPERADMIN_INFRASTRUCTURE_HEALTH_ROUTES = {
  "root": "/frontend_superadmin/superadmin_infrastructure",
  "screen": "/frontend_superadmin/superadmin_infrastructure/infrastructure_health"
} as const;
export const SUPERADMIN_SYSTEM_MANAGEMENT_NAV_ROUTES = SUPERADMIN_INFRASTRUCTURE_HEALTH_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_INFRASTRUCTURE_HEALTH_API = {} as const;
