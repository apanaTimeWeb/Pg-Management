import { OWNER_PROFILE_DETAILS_URLS } from './profile_details/owner_profile_details_url_config';

/** Domain routing only; the existing profile_details leaf owns all profile presentation. */
export const OWNER_PROFILE_ROUTES = {
  page: '/frontend_owner/owner_profile',
  details: OWNER_PROFILE_DETAILS_URLS.page,
  legacy: OWNER_PROFILE_DETAILS_URLS.legacy,
  personal: OWNER_PROFILE_DETAILS_URLS.personal,
  security: OWNER_PROFILE_DETAILS_URLS.security,
  sessions: OWNER_PROFILE_DETAILS_URLS.sessions,
} as const;
