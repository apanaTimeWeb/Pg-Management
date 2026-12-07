// RESPONSIBILITY: Verified superadmin_marketing navigation contract; no invented API routes.
export const SUPERADMIN_MARKETING_LEADS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_marketing",
  "screen": "/frontend_superadmin/superadmin_marketing/marketing_leads"
} as const;
export const SUPERADMIN_MARKETING_NAV_ROUTES = SUPERADMIN_MARKETING_LEADS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_MARKETING_LEADS_API = {} as const;
