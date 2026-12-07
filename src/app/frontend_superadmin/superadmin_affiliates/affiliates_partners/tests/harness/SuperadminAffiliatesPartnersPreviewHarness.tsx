'use client';
import { Suspense } from 'react';
import { SuperadminAffiliatesPartnersMain } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/components/SuperadminAffiliatesPartnersMain';

// Existing source preview, not a real API or permission test.
// Route input is supplied explicitly; no Next.js navigation shim is needed.
import type { SuperadminAffiliatesPartnersHostInput } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/contracts/host-stubs';
export function SuperadminAffiliatesPartnersPreviewHarness(input: SuperadminAffiliatesPartnersHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminAffiliatesPartnersMain {...input}/></Suspense>;
}
