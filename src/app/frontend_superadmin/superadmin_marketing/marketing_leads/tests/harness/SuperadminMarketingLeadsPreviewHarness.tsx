'use client';
import { Suspense } from 'react';
import { SuperadminMarketingLeadsMain } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/components/SuperadminMarketingLeadsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminMarketingLeadsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminMarketingLeadsMain/></Suspense>;
}
