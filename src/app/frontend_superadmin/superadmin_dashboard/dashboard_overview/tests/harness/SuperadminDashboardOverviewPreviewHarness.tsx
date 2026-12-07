'use client';
import { Suspense } from 'react';
import { SuperadminDashboardMain } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/components/SuperadminDashboardMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminDashboardOverviewPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminDashboardMain/></Suspense>;
}
