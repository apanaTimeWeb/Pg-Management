'use client';
import { Suspense } from 'react';
import { SuperadminLoginAuthenticationMain } from '@/app/frontend_superadmin/superadmin_login/login_authentication/components/SuperadminLoginAuthenticationMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminLoginAuthenticationPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminLoginAuthenticationMain navigation={{dashboardHref: '/frontend_superadmin/superadmin_dashboard/dashboard_overview'}}/></Suspense>;
}
