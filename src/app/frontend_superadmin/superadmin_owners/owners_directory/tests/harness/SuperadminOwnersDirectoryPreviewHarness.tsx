'use client';
import { Suspense } from 'react';
import { SuperadminOwnersDirectoryMain } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no Next navigation shim is needed by this harness.
import type { SuperadminOwnersDirectoryHostInput } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/contracts/host-stubs';
export function SuperadminOwnersDirectoryPreviewHarness(input: SuperadminOwnersDirectoryHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminOwnersDirectoryMain {...input}/></Suspense>;
}
