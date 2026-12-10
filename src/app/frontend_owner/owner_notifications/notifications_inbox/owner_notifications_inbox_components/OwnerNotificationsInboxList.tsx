import type { OwnerInboxNotification } from '../owner_notifications_inbox_types/OwnerNotificationsInboxTypes';
import { OwnerNotificationsInboxCard } from './OwnerNotificationsInboxCard';
import { OwnerNotificationsInboxEmpty } from './OwnerNotificationsInboxEmpty';

/** Original scroll container, ordering and empty-state condition. */
export function OwnerNotificationsInboxList({ displayedNotifications }: { displayedNotifications: OwnerInboxNotification[] }) {
  return (
            <div className="flex-1 overflow-y-auto p-2">
              {displayedNotifications.map((notif) => (
                <OwnerNotificationsInboxCard key={notif.id} notif={notif} />
              ))}
              
              {displayedNotifications.length === 0 && (
                <OwnerNotificationsInboxEmpty />
              )}
            </div>
  );
}
