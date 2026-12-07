// @ts-nocheck
// DATA FLOW: Mock data → useState (synchronous) → AnalyticsPage
'use client';

import { useState } from 'react';
import { MOCK_DASHBOARD_STATS } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/mocks/superadmin_analytics_reports_mock_dashboard_stats';
import type { SuperadminAnalyticsReportsStats } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/types/SuperadminAnalyticsReports.types';

export function useSuperadminAnalyticsReportsData() {
  const [stats] = useState<SuperadminAnalyticsReportsStats>(MOCK_DASHBOARD_STATS as unknown as SuperadminAnalyticsReportsStats);
  const [loading] = useState(false);

  return { stats, loading };
}
