'use client';
import {useSuperadminProfileIdentity} from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
import {SuperadminProfileAccountHost} from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountHost';

// Host supplies presentation identity; no login module or session storage dependency.
export function SuperadminProfileAccountMain(){
  const identity = useSuperadminProfileIdentity();
  return <SuperadminProfileAccountHost session={identity}/>;
}
