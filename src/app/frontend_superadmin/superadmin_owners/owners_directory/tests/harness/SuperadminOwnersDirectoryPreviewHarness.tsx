'use client';
import { Suspense } from 'react';
import { SuperadminOwnerManagementMain } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnerManagementMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminOwnersDirectoryPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminOwnerManagementMain/></Suspense>;
}
