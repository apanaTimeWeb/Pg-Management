import { OWNER_REPORTS_ROUTES } from '../owner_reports_url_config';

export const OWNER_REPORTS_DOMAIN_LINKS = [
  { label: 'Reports & Analytics', href: OWNER_REPORTS_ROUTES.analytics, key: 'analytics' },
  { label: 'Business Intelligence', href: OWNER_REPORTS_ROUTES.businessIntelligence, key: 'bi' },
] as const;
