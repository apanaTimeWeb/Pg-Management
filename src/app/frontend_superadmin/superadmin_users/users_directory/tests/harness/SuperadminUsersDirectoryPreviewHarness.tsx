'use client';
import { Suspense } from 'react';
import { SuperadminUsersDirectoryMain } from '@/app/frontend_superadmin/superadmin_users/users_directory/components/SuperadminUsersDirectoryMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminUsersDirectoryPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminUsersDirectoryMain/></Suspense>;
}
