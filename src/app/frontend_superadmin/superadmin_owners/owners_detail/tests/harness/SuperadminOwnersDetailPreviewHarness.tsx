'use client';
import { Suspense } from 'react';
import Owner360Page from '@/app/frontend_superadmin/superadmin_owners/owners_detail/[id]/page';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminOwnersDetailPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><Owner360Page/></Suspense>;
}
