import { CheckCircle2 } from 'lucide-react';

/** List heading and existing inert mark-all-read action. */
export function OwnerNotificationsInboxHeader({ filterUnread }: { filterUnread: boolean }) {
  return (
            <div className="flex items-center justify-between p-5 border-b border-border/50">
              <h2 className="font-bold text-primary">{filterUnread ? 'Unread Notifications' : 'All Notifications'}</h2>
              <button data-testid="owner_notifications_inbox-header-mark-all" className="text-sm font-semibold text-[#F5A623] hover:text-[#e09612] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Mark all as read
              </button>
            </div>
  );
}
