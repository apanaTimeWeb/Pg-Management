// RESPONSIBILITY: Verified superadmin_feature_flags navigation contract; no invented API routes.
export const SUPERADMIN_FEATURE_FLAGS_CONTROLS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_feature_flags",
  "screen": "/frontend_superadmin/superadmin_feature_flags/feature_flags_controls"
} as const;
export const SUPERADMIN_FEATURE_FLAGS_NAV_ROUTES = SUPERADMIN_FEATURE_FLAGS_CONTROLS_ROUTES;
export const SUPERADMIN_FEATURE_FLAGS_URL = SUPERADMIN_FEATURE_FLAGS_CONTROLS_ROUTES.root;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_FEATURE_FLAGS_CONTROLS_API = {} as const;

// Existing source tabs are retained as local views pending standalone/contract qualification.
export const SUPERADMIN_FEATURE_FLAGS_CONTROLS_VIEW_ROUTES = [
  {
    "tab": "flags",
    "label": "Feature flags",
    "href": "/frontend_superadmin/superadmin_feature_flags/feature_flags_controls?view=workspace&tab=flags"
  },
  {
    "tab": "system",
    "label": "System version",
    "href": "/frontend_superadmin/superadmin_feature_flags/feature_flags_controls?view=workspace&tab=system"
  }
] as const;
