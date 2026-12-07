'use client';
import { Suspense } from 'react';
import { SuperadminProfileAccountMain } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountMain';
import { SuperadminProfileIdentityProvider } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';

// Existing source preview, not a real API or permission test.
// Explicit route input and fixture identity; no Next navigation shim needed.
import type { SuperadminProfileAccountHostInput } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/host-stubs';
export function SuperadminProfileAccountPreviewHarness(input: Pick<SuperadminProfileAccountHostInput, 'tab'> = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminProfileIdentityProvider identity={{name:'Demo administrator',email:'demo@example.test'}}><SuperadminProfileAccountMain {...input}/></SuperadminProfileIdentityProvider></Suspense>;
}
