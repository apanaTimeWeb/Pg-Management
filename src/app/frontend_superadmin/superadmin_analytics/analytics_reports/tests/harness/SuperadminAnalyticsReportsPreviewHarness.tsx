'use client';
import { Suspense } from 'react';
import { SuperadminAnalyticsReportsMain } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no Next navigation shim is needed by this harness.
import type { SuperadminAnalyticsReportsHostInput } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/contracts/host-stubs';
export function SuperadminAnalyticsReportsPreviewHarness(input: SuperadminAnalyticsReportsHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminAnalyticsReportsMain {...input}/></Suspense>;
}
