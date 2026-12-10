import { OwnerAuthFirstLoginMain } from '@/app/frontend_owner/owner_auth/auth_first_login/owner_auth_first_login_components/OwnerAuthFirstLoginMain';

/** Preserve original physical route and its existing guard/boundaries; no duplicate business implementation. */
export default function OwnerFirstLogin() {
  return <OwnerAuthFirstLoginMain />;
}
