// RESPONSIBILITY: Verified superadmin_infrastructure navigation contract; no invented API routes.
export const SUPERADMIN_INFRASTRUCTURE_HEALTH_ROUTES = {
  "root": "/frontend_superadmin/superadmin_infrastructure",
  "screen": "/frontend_superadmin/superadmin_infrastructure/infrastructure_health"
} as const;
export const SUPERADMIN_SYSTEM_MANAGEMENT_NAV_ROUTES = SUPERADMIN_INFRASTRUCTURE_HEALTH_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_INFRASTRUCTURE_HEALTH_API = {} as const;

// Existing source tabs remain local views until standalone/contract qualification.
export const SUPERADMIN_INFRASTRUCTURE_HEALTH_VIEW_ROUTES = [
  {
    "tab": "health",
    "label": "System health",
    "href": "/frontend_superadmin/superadmin_infrastructure/infrastructure_health?view=workspace&tab=health"
  },
  {
    "tab": "logs",
    "label": "Error logs",
    "href": "/frontend_superadmin/superadmin_infrastructure/infrastructure_health?view=workspace&tab=logs"
  },
  {
    "tab": "jobs",
    "label": "Background jobs",
    "href": "/frontend_superadmin/superadmin_infrastructure/infrastructure_health?view=workspace&tab=jobs"
  },
  {
    "tab": "maintenance",
    "label": "Maintenance mode",
    "href": "/frontend_superadmin/superadmin_infrastructure/infrastructure_health?view=workspace&tab=maintenance"
  }
] as const;
