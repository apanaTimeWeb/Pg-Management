'use client';
import {useSuperadminProfileIdentity} from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
import {SuperadminProfileMain} from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileMain';

// Host supplies presentation identity; no login module or session storage dependency.
export function SuperadminProfileAccountMain(){
  const identity = useSuperadminProfileIdentity();
  return <SuperadminProfileMain session={identity}/>;
}
