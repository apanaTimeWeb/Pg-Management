/** Canonical operational and sample routes; legacy sample alias retained. */
export const OWNER_SETTINGS_CONFIGURATION_ROUTES = {
  page: '/frontend_owner/owner_settings/settings_configuration',
  sample: '/frontend_owner/owner_settings/settings_configuration/sample',
  legacySample: '/frontend_owner/pg_settings',
} as const;

/** No verified settings update endpoint. */
export const OWNER_SETTINGS_CONFIGURATION_API = {} as const;
