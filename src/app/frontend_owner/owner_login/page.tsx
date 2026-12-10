import { OwnerAuthLoginMain } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_components/OwnerAuthLoginMain';

/** Preserve original physical route and its existing guard/boundaries; no duplicate business implementation. */
export default function OwnerLogin() {
  return <OwnerAuthLoginMain />;
}
