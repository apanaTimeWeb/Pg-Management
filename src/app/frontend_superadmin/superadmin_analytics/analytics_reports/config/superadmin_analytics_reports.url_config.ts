// RESPONSIBILITY: Verified superadmin_analytics navigation contract; no invented API routes.
export const SUPERADMIN_ANALYTICS_REPORTS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_analytics",
  "screen": "/frontend_superadmin/superadmin_analytics/analytics_reports"
} as const;
export const SUPERADMIN_ANALYTICS_NAV_ROUTES = SUPERADMIN_ANALYTICS_REPORTS_ROUTES;
export const SUPERADMIN_ANALYTICS_URL = SUPERADMIN_ANALYTICS_REPORTS_ROUTES.root;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_ANALYTICS_REPORTS_API = {} as const;

// Existing source tabs are retained as local views pending standalone/contract qualification.
export const SUPERADMIN_ANALYTICS_REPORTS_VIEW_ROUTES = [
  {
    "tab": "pg",
    "label": "PG reports",
    "href": "/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=pg"
  },
  {
    "tab": "users",
    "label": "User reports",
    "href": "/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=users"
  },
  {
    "tab": "subscriptions",
    "label": "Subscriptions",
    "href": "/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=subscriptions"
  },
  {
    "tab": "financial",
    "label": "Financials",
    "href": "/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=financial"
  },
  {
    "tab": "operational",
    "label": "Operations",
    "href": "/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=operational"
  }
] as const;
