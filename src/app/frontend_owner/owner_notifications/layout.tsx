import type { ReactNode } from 'react';
import Link from 'next/link';
import { Bell } from 'lucide-react';
import { OWNER_NOTIFICATIONS_INBOX_URLS } from '@/app/frontend_owner/owner_notifications/notifications_inbox/config/owner_notifications_inbox.url_config';
import { OWNER_NOTIFICATIONS_PREFERENCES_URLS } from '@/app/frontend_owner/owner_notifications/notifications_preferences/config/owner_notifications_preferences.url_config';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-page-title font-bold text-text-primary">
            <Bell size={18} strokeWidth={2} aria-hidden="true" className="text-primary-text" />
            Notification Center
          </h1>
          <p className="mt-1 text-sm text-text-secondary">Manage all your property alerts, communications, and delivery channels.</p>
        </div>
        <nav aria-label="Notification Center" className="flex flex-wrap gap-2 rounded-lg bg-overlay p-1">
          <Link className="rounded-md px-4 py-2 text-text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus-ring" href={OWNER_NOTIFICATIONS_INBOX_URLS.page}>Inbox</Link>
          <Link className="rounded-md px-4 py-2 text-text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus-ring" href={OWNER_NOTIFICATIONS_PREFERENCES_URLS.page}>Channels Setup</Link>
        </nav>
      </div>
      {children}
    </div>
  );
}
