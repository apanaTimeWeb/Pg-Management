import { OWNER_NOTIFICATIONS_ROUTES } from '../owner_notifications_url_config';

export const OWNER_NOTIFICATIONS_DOMAIN_LINKS = [
  { label: 'Inbox', href: OWNER_NOTIFICATIONS_ROUTES.inbox },
  { label: 'Channels Setup', href: OWNER_NOTIFICATIONS_ROUTES.preferences },
] as const;
