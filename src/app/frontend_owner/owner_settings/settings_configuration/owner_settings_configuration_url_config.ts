/** S18A: canonical sample route and existing legacy alias; operational view remains at its original route until S18B. */
export const OWNER_SETTINGS_CONFIGURATION_ROUTES = {
  sample: '/frontend_owner/owner_settings/settings_configuration/sample',
  legacySample: '/frontend_owner/pg_settings',
} as const;

/** No verified settings update endpoint. */
export const OWNER_SETTINGS_CONFIGURATION_API = {} as const;
