'use client';
import { Suspense } from 'react';
import { SuperadminDashboardOverviewMain } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/components/SuperadminDashboardOverviewMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminDashboardOverviewPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminDashboardOverviewMain/></Suspense>;
}
