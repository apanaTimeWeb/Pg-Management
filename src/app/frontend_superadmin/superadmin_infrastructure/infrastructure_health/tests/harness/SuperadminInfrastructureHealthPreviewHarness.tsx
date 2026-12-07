'use client';
import { Suspense } from 'react';
import { SuperadminInfrastructureHealthMain } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/components/SuperadminInfrastructureHealthMain';

// Existing source preview, not a real API or permission test.
// Route input is explicit; no Next.js navigation shim is needed.
import type { SuperadminInfrastructureHealthHostInput } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/contracts/host-stubs';
export function SuperadminInfrastructureHealthPreviewHarness(input: SuperadminInfrastructureHealthHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminInfrastructureHealthMain {...input}/></Suspense>;
}
