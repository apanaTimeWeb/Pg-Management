'use client';
import { Suspense } from 'react';
import { SuperadminSystemManagementMain } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/components/SuperadminSystemManagementMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminInfrastructureHealthPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminSystemManagementMain/></Suspense>;
}
