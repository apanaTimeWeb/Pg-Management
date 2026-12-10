import { OWNER_SETTINGS_CONFIGURATION_ROUTES } from './settings_configuration/owner_settings_configuration_url_config';

/** Domain routing only; sample and operational configuration remain separate. */
export const OWNER_SETTINGS_ROUTES = {
  page: '/frontend_owner/owner_settings',
  configuration: OWNER_SETTINGS_CONFIGURATION_ROUTES.page,
  sample: OWNER_SETTINGS_CONFIGURATION_ROUTES.sample,
  legacySample: OWNER_SETTINGS_CONFIGURATION_ROUTES.legacySample,
  legacyRole: '/owner/settings',
} as const;

/** Historical registered role URL; kept as a named contract without a duplicate config file. */
export const OWNER_SETTINGS_URL = OWNER_SETTINGS_ROUTES.legacyRole;
