import { OWNER_NOTICES_ANNOUNCEMENTS_ROUTES } from './notices_announcements/owner_notices_announcements_url_config';

/** Domain routing only; original stored and sample views remain distinct. */
export const OWNER_NOTICES_ROUTES = {
  page: '/frontend_owner/owner_notices',
  stored: OWNER_NOTICES_ANNOUNCEMENTS_ROUTES.page,
  sample: OWNER_NOTICES_ANNOUNCEMENTS_ROUTES.sample,
  legacySample: OWNER_NOTICES_ANNOUNCEMENTS_ROUTES.legacySample,
  legacyRole: '/owner/notices',
} as const;
