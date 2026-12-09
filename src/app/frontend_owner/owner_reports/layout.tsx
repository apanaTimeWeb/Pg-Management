import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_REPORTS_ANALYTICS_URLS } from '@/app/frontend_owner/owner_reports/reports_analytics/config/owner_reports_analytics.url_config';
import { OWNER_REPORTS_BUSINESS_INTELLIGENCE_URLS } from '@/app/frontend_owner/owner_reports/reports_business_intelligence/config/owner_reports_business_intelligence.url_config';

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4"><nav aria-label="Reports" className="flex flex-wrap gap-2 border-b border-border pb-3"><Link className="rounded-md px-4 py-2 text-text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus-ring" href={OWNER_REPORTS_ANALYTICS_URLS.page}>Reports & Analytics</Link><Link className="rounded-md px-4 py-2 text-text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus-ring" href={OWNER_REPORTS_BUSINESS_INTELLIGENCE_URLS.page}>Business Intelligence</Link></nav>{children}</div>;
}
