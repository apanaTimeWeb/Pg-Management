'use client';
import { Suspense } from 'react';
import { SuperadminAffiliatesPartnersMain } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/components/SuperadminAffiliatesPartnersMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminAffiliatesPartnersPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminAffiliatesPartnersMain/></Suspense>;
}
