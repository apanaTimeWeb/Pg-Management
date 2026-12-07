'use client';
import { Suspense } from 'react';
import { SuperadminOwnersDirectoryMain } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminOwnersDirectoryPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminOwnersDirectoryMain/></Suspense>;
}
