// Source-backed presentation contract. Not proof of authenticated session or tenant authorization.
import type { SuperadminProfileIdentity } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
export interface SuperadminProfileAccountHostInput {
  session: SuperadminProfileIdentity;
  tab?: string;
}
