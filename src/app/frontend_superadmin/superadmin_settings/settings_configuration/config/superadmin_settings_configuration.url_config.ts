// RESPONSIBILITY: Verified superadmin_settings navigation contract; no invented API routes.
export const SUPERADMIN_SETTINGS_CONFIGURATION_ROUTES = {
  "root": "/frontend_superadmin/superadmin_settings",
  "screen": "/frontend_superadmin/superadmin_settings/settings_configuration"
} as const;
export const SUPERADMIN_SETTINGS_NAV_ROUTES = SUPERADMIN_SETTINGS_CONFIGURATION_ROUTES;
export const SUPERADMIN_SETTINGS_URL = SUPERADMIN_SETTINGS_CONFIGURATION_ROUTES.root;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_SETTINGS_CONFIGURATION_API = {} as const;

// Existing source tabs remain local views until standalone/contract qualification.
export const SUPERADMIN_SETTINGS_CONFIGURATION_VIEW_ROUTES = [
  {
    "tab": "platform",
    "label": "Platform settings",
    "href": "/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=platform"
  },
  {
    "tab": "pg",
    "label": "Default PG settings",
    "href": "/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=pg"
  },
  {
    "tab": "notifications",
    "label": "Notification rules",
    "href": "/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=notifications"
  },
  {
    "tab": "security",
    "label": "Security policy",
    "href": "/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=security"
  },
  {
    "tab": "storage",
    "label": "File and storage",
    "href": "/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=storage"
  }
] as const;
