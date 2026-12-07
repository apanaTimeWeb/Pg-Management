// RESPONSIBILITY: Verified superadmin_integrations navigation contract; no invented API routes.
export const SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_integrations",
  "screen": "/frontend_superadmin/superadmin_integrations/integrations_providers"
} as const;
export const SUPERADMIN_INTEGRATIONS_NAV_ROUTES = SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_INTEGRATIONS_PROVIDERS_API = {} as const;
