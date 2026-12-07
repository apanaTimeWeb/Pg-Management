// RESPONSIBILITY: Verified superadmin_properties navigation contract; no invented API routes.
export const SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES = {
  "root": "/frontend_superadmin/superadmin_properties",
  "screen": "/frontend_superadmin/superadmin_properties/properties_portfolio",
  "pending": "/frontend_superadmin/superadmin_properties?tab=pending",
  "suspended": "/frontend_superadmin/superadmin_properties?tab=suspended",
  "archived": "/frontend_superadmin/superadmin_properties?tab=archived",
  "add": "/frontend_superadmin/superadmin_properties?tab=add"
} as const;
export const SUPERADMIN_PGS_NAV_ROUTES = SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_PROPERTIES_PORTFOLIO_API = {} as const;

// Existing portfolio views and compatibility selector; onboarding remains a separate owner.
export const SUPERADMIN_PROPERTIES_PORTFOLIO_LOCAL_TABS = ['all','pending','suspended','archived'] as const;
export const SUPERADMIN_PROPERTIES_PORTFOLIO_SOURCE_TABS = [...SUPERADMIN_PROPERTIES_PORTFOLIO_LOCAL_TABS, 'add'] as const;
