import { redirect } from 'next/navigation';
import { MANAGER_BROADCASTS_ANNOUNCEMENTS_ROUTES } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/config/manager_broadcasts_announcements.url_config';
export default async function ManagerBroadcastsDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_BROADCASTS_ANNOUNCEMENTS_ROUTES.page + (suffix ? '?' + suffix : ''));
}
