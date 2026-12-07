'use client';
import { Suspense } from 'react';
import { SuperadminIntegrationsProvidersMain } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/components/SuperadminIntegrationsProvidersMain';

// Existing source preview, not a real API or permission test.
// Route input is supplied explicitly; no Next.js navigation shim is needed.
import type { SuperadminIntegrationsProvidersHostInput } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/contracts/host-stubs';
export function SuperadminIntegrationsProvidersPreviewHarness(input: SuperadminIntegrationsProvidersHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminIntegrationsProvidersMain {...input}/></Suspense>;
}
