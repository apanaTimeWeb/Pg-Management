import { OWNER_NOTICES_ROUTES } from '../owner_notices_url_config';

export const OWNER_NOTICES_DOMAIN_LINKS = [
  { label: 'Notices & Announcements', href: OWNER_NOTICES_ROUTES.sample },
  { label: 'Communication & Notices', href: OWNER_NOTICES_ROUTES.stored },
] as const;
