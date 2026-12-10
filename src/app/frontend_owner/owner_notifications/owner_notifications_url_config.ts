import { OWNER_NOTIFICATIONS_INBOX_URLS } from './notifications_inbox/owner_notifications_inbox_url_config';
import { OWNER_NOTIFICATIONS_PREFERENCES_URLS } from './notifications_preferences/owner_notifications_preferences_url_config';

/** Domain routing only; leaves retain independent business ownership. */
export const OWNER_NOTIFICATIONS_ROUTES = {
  page: '/frontend_owner/owner_notifications',
  inbox: OWNER_NOTIFICATIONS_INBOX_URLS.page,
  preferences: OWNER_NOTIFICATIONS_PREFERENCES_URLS.page,
  legacy: OWNER_NOTIFICATIONS_INBOX_URLS.legacy,
} as const;
