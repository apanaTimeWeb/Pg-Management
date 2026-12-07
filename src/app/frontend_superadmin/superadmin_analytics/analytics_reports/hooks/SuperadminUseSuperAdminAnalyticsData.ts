// @ts-nocheck
// DATA FLOW: Mock data → useState (synchronous) → AnalyticsPage
'use client';

import { useState } from 'react';
import { MOCK_DASHBOARD_STATS } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/mocks/superadmin_analytics_reports_mock_dashboard_stats';
import type { SuperAdminAnalyticsStats } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/types/SuperAdminAnalytics.types';

export function SuperadminUseSuperAdminAnalyticsData() {
  const [stats] = useState<SuperAdminAnalyticsStats>(MOCK_DASHBOARD_STATS as unknown as SuperAdminAnalyticsStats);
  const [loading] = useState(false);

  return { stats, loading };
}
