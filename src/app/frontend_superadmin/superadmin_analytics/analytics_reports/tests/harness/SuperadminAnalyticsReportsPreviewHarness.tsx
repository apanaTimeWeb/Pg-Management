'use client';
import { Suspense } from 'react';
import { SuperadminAnalyticsMain } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminAnalyticsReportsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminAnalyticsMain/></Suspense>;
}
