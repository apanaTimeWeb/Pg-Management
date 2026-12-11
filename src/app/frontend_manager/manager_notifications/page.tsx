import { redirect } from 'next/navigation';
import { MANAGER_NOTIFICATIONS_INBOX_ROUTES } from '@/app/frontend_manager/manager_notifications/notifications_inbox/config/manager_notifications_inbox.url_config';
export default async function ManagerNotificationsDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_NOTIFICATIONS_INBOX_ROUTES.page + (suffix ? '?' + suffix : ''));
}
