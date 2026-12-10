import { OWNER_REPORTS_ANALYTICS_URLS } from './reports_analytics/owner_reports_analytics_url_config';
import { OWNER_REPORTS_BUSINESS_INTELLIGENCE_URLS } from './reports_business_intelligence/owner_reports_business_intelligence_url_config';

/** Domain route composition only. Preserve the original sample and BI destinations. */
export const OWNER_REPORTS_ROUTES = {
  page: '/frontend_owner/owner_reports',
  analytics: OWNER_REPORTS_ANALYTICS_URLS.page,
  businessIntelligence: OWNER_REPORTS_BUSINESS_INTELLIGENCE_URLS.page,
  legacyAnalytics: OWNER_REPORTS_ANALYTICS_URLS.legacy,
  legacyRole: '/owner/reports',
} as const;
