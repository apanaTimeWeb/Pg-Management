import { redirect } from 'next/navigation';
import { MANAGER_HOUSEKEEPING_TASKS_ROUTES } from '@/app/frontend_manager/manager_housekeeping/housekeeping_tasks/config/manager_housekeeping_tasks.url_config';

export default async function ManagerDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_HOUSEKEEPING_TASKS_ROUTES.page + (suffix ? '?' + suffix : ''));
}
