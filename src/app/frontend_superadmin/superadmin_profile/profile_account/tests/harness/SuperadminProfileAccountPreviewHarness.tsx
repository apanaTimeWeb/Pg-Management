'use client';
import { Suspense } from 'react';
import { SuperadminProfileAccountMain } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountMain';
import { SuperadminProfileIdentityProvider } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminProfileAccountPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminProfileIdentityProvider identity={{name:'Demo administrator',email:'demo@example.test'}}><SuperadminProfileAccountMain/></SuperadminProfileIdentityProvider></Suspense>;
}
