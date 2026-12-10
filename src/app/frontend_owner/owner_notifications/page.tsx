import { redirect } from 'next/navigation';
import { OWNER_NOTIFICATIONS_ROUTES } from './owner_notifications_url_config';

/** Preserve the default Inbox destination and forward all query values, including repeats. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach((entry) => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const query = params.toString();
  redirect(OWNER_NOTIFICATIONS_ROUTES.inbox + (query ? '?' + query : ''));
}
