'use client';
import { Suspense } from 'react';
import { SuperadminUsersDirectoryMain } from '@/app/frontend_superadmin/superadmin_users/users_directory/components/SuperadminUsersDirectoryMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no navigation shim needed.
import type { SuperadminUsersDirectoryHostInput } from '@/app/frontend_superadmin/superadmin_users/users_directory/contracts/host-stubs';
export function SuperadminUsersDirectoryPreviewHarness(input: SuperadminUsersDirectoryHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminUsersDirectoryMain {...input}/></Suspense>;
}
