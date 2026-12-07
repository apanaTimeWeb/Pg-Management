// RESPONSIBILITY: Verified superadmin_affiliates navigation contract; no invented API routes.
export const SUPERADMIN_AFFILIATES_PARTNERS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_affiliates",
  "screen": "/frontend_superadmin/superadmin_affiliates/affiliates_partners"
} as const;
export const SUPERADMIN_AFFILIATES_NAV_ROUTES = SUPERADMIN_AFFILIATES_PARTNERS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_AFFILIATES_PARTNERS_API = {} as const;

// Existing source tabs are retained as local views pending standalone/contract qualification.
export const SUPERADMIN_AFFILIATES_PARTNERS_VIEW_ROUTES = [
  {
    "tab": "partners",
    "label": "Active partners",
    "href": "/frontend_superadmin/superadmin_affiliates/affiliates_partners?view=workspace&tab=partners"
  },
  {
    "tab": "payouts",
    "label": "Commission payouts",
    "href": "/frontend_superadmin/superadmin_affiliates/affiliates_partners?view=workspace&tab=payouts"
  },
  {
    "tab": "settings",
    "label": "Program settings",
    "href": "/frontend_superadmin/superadmin_affiliates/affiliates_partners?view=workspace&tab=settings"
  }
] as const;
