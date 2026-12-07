// RESPONSIBILITY: Verified superadmin_plans navigation contract; no invented API routes.
export const SUPERADMIN_PLANS_SUBSCRIPTIONS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_plans",
  "screen": "/frontend_superadmin/superadmin_plans/plans_subscriptions",
  "subscriptions": "/frontend_superadmin/superadmin_plans?tab=subscriptions",
  "workflow": "/frontend_superadmin/superadmin_plans?tab=workflow"
} as const;
export const SUPERADMIN_PLANS_NAV_ROUTES = SUPERADMIN_PLANS_SUBSCRIPTIONS_ROUTES;
export const SUPERADMIN_PLANS_URL = SUPERADMIN_PLANS_SUBSCRIPTIONS_ROUTES.root;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_PLANS_SUBSCRIPTIONS_API = {} as const;

// Existing source tabs remain local views until standalone/contract qualification.
export const SUPERADMIN_PLANS_SUBSCRIPTIONS_VIEW_ROUTES = [
  {
    "tab": "plans",
    "label": "Pricing plans",
    "href": "/frontend_superadmin/superadmin_plans/plans_subscriptions?view=workspace&tab=plans"
  },
  {
    "tab": "subscriptions",
    "label": "Active subscriptions",
    "href": "/frontend_superadmin/superadmin_plans/plans_subscriptions?view=workspace&tab=subscriptions"
  },
  {
    "tab": "features",
    "label": "Feature access",
    "href": "/frontend_superadmin/superadmin_plans/plans_subscriptions?view=workspace&tab=features"
  },
  {
    "tab": "workflow",
    "label": "Renewal workflow",
    "href": "/frontend_superadmin/superadmin_plans/plans_subscriptions?view=workspace&tab=workflow"
  }
] as const;
