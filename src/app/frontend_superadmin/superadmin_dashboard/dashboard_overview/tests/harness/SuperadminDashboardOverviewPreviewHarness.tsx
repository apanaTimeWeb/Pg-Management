'use client';
import { Suspense } from 'react';
import { SuperadminDashboardOverviewMain } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/components/SuperadminDashboardOverviewMain';

// Existing source preview, not a real API or permission test.
// Optional source-backed fixture inputs; no host service or router required by this preview.
import type { SuperadminDashboardOverviewPreviewInput } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/contracts/host-stubs';
export function SuperadminDashboardOverviewPreviewHarness(input: SuperadminDashboardOverviewPreviewInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminDashboardOverviewMain {...input}/></Suspense>;
}
