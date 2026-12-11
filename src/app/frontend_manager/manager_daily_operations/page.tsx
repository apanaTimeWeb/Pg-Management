import { redirect } from 'next/navigation';
import { MANAGER_DAILY_OPERATIONS_CHECKLIST_ROUTES } from '@/app/frontend_manager/manager_daily_operations/daily_operations_checklist/config/manager_daily_operations_checklist.url_config';

export default async function ManagerDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_DAILY_OPERATIONS_CHECKLIST_ROUTES.page + (suffix ? '?' + suffix : ''));
}
