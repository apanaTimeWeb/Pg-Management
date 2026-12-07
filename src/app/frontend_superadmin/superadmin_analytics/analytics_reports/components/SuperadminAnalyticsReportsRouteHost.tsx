// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminAnalyticsReportsMain } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsMain';
import { SUPERADMIN_ANALYTICS_REPORTS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/config/superadmin_analytics_reports.url_config';

export function SuperadminAnalyticsReportsRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminAnalyticsReportsMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_ANALYTICS_REPORTS_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
