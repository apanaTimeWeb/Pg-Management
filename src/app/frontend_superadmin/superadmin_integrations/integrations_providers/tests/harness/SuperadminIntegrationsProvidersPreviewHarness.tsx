'use client';
import { Suspense } from 'react';
import { SuperadminIntegrationsProvidersMain } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/components/SuperadminIntegrationsProvidersMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminIntegrationsProvidersPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminIntegrationsProvidersMain/></Suspense>;
}
