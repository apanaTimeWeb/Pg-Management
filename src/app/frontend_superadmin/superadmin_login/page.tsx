// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES } from '@/app/frontend_superadmin/superadmin_login/login_authentication/config/superadmin_login_authentication.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.screen + (suffix ? '?' + suffix : ''));
}
