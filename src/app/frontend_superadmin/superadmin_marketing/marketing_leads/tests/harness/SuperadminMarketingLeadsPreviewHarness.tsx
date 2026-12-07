'use client';
import { Suspense } from 'react';
import { SuperadminMarketingLeadsMain } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/components/SuperadminMarketingLeadsMain';

// Existing source preview, not a real API or permission test.
// Route input is supplied explicitly; no Next.js navigation shim is needed.
import type { SuperadminMarketingLeadsHostInput } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/contracts/host-stubs';
export function SuperadminMarketingLeadsPreviewHarness(input: SuperadminMarketingLeadsHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminMarketingLeadsMain {...input}/></Suspense>;
}
