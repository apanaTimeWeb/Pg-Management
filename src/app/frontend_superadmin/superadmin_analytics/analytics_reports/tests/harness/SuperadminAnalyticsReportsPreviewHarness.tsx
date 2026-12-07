'use client';
import { Suspense } from 'react';
import { SuperadminAnalyticsReportsMain } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminAnalyticsReportsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminAnalyticsReportsMain/></Suspense>;
}
