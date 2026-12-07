'use client';
import {useSuperadminProfileIdentity} from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
import {SuperadminProfileAccountHost} from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountHost';

// Host supplies presentation identity; no login module or session storage dependency.
import type { SuperadminProfileAccountHostInput } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/host-stubs';
export function SuperadminProfileAccountMain({ tab }: Pick<SuperadminProfileAccountHostInput, 'tab'> = {}){
  const identity = useSuperadminProfileIdentity();
  return <SuperadminProfileAccountHost session={identity} tab={tab}/>;
}
