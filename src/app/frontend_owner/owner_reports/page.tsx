import { redirect } from 'next/navigation';
import { OWNER_REPORTS_BUSINESS_INTELLIGENCE_URLS } from '@/app/frontend_owner/owner_reports/reports_business_intelligence/owner_reports_business_intelligence_url_config';

export default function Page() {
  redirect(OWNER_REPORTS_BUSINESS_INTELLIGENCE_URLS.page);
}
