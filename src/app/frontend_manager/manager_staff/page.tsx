import { redirect } from 'next/navigation';
import { MANAGER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_manager/manager_staff/staff_directory/config/manager_staff_directory.url_config';
export default async function ManagerStaffDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_STAFF_DIRECTORY_ROUTES.page + (suffix ? '?' + suffix : ''));
}
