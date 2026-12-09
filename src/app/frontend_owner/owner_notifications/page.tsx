import { redirect } from 'next/navigation';
import { OWNER_NOTIFICATIONS_INBOX_URLS } from '@/app/frontend_owner/owner_notifications/notifications_inbox/config/owner_notifications_inbox.url_config';

export default function Page() {
  redirect(OWNER_NOTIFICATIONS_INBOX_URLS.page);
}
