// RESPONSIBILITY: Verified superadmin_affiliates navigation contract; no invented API routes.
export const SUPERADMIN_AFFILIATES_PARTNERS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_affiliates",
  "screen": "/frontend_superadmin/superadmin_affiliates/affiliates_partners"
} as const;
export const SUPERADMIN_AFFILIATES_NAV_ROUTES = SUPERADMIN_AFFILIATES_PARTNERS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_AFFILIATES_PARTNERS_API = {} as const;
