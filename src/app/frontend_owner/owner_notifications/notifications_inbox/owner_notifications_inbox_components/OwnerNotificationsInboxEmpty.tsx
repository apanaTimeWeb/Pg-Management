import { Bell } from 'lucide-react';

/** Original empty state. */
export function OwnerNotificationsInboxEmpty() {
  return (
                <div data-testid="owner_notifications_inbox-list-empty" className="h-full flex flex-col items-center justify-center p-12 text-center">
                  <Bell className="w-12 h-12 text-gray-200 mb-4" />
                  <h3 className="font-bold text-primary text-lg">You're all caught up!</h3>
                  <p className="text-[var(--text-disabled)]">No new notifications in this view.</p>
                </div>
  );
}
