import { redirect } from 'next/navigation';
import { MANAGER_PROFILE_ACCOUNT_ROUTES } from '@/app/frontend_manager/manager_profile/profile_account/config/manager_profile_account.url_config';
export default async function ManagerProfileDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_PROFILE_ACCOUNT_ROUTES.page + (suffix ? '?' + suffix : ''));
}
