'use client';
import { Suspense } from 'react';
import { SuperadminOwnersDetailWorkspace } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/components/SuperadminOwnersDetailWorkspace';
import type { SuperadminOwnersDetailHostInput } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/contracts/host-stubs';

// Existing source preview, not a real API or permission test.
// The requested identity is explicit; no Next navigation shim is needed.
export function SuperadminOwnersDetailPreviewHarness({ id }: SuperadminOwnersDetailHostInput = { id: '2' }) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminOwnersDetailWorkspace key={id} id={id}/></Suspense>;
}
