import { redirect } from 'next/navigation';
import { OWNER_NOTIFICATIONS_INBOX_URLS } from '@/app/frontend_owner/owner_notifications/notifications_inbox/owner_notifications_inbox_url_config';

export default function Page() {
  redirect(OWNER_NOTIFICATIONS_INBOX_URLS.page);
}
