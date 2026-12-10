'use client';

import { useOwnerNotificationsInbox } from '../owner_notifications_inbox_hooks/useOwnerNotificationsInbox';
import { OwnerNotificationsInboxFilters } from './OwnerNotificationsInboxFilters';
import { OwnerNotificationsInboxHeader } from './OwnerNotificationsInboxHeader';
import { OwnerNotificationsInboxList } from './OwnerNotificationsInboxList';

/** Compose the original local inbox; domain layout owns Notification Center heading. */
export default function OwnerNotificationsInboxMain() {
  const { filterUnread, setFilterUnread, displayedNotifications } = useOwnerNotificationsInbox();
  return (
    <div className="bg-card rounded-2xl shadow-sm border border-border/50 min-h-[600px] flex flex-col md:flex-row">
      <OwnerNotificationsInboxFilters filterUnread={filterUnread} setFilterUnread={setFilterUnread} />
      <div className="flex-1 p-0 flex flex-col">
        <OwnerNotificationsInboxHeader filterUnread={filterUnread} />
        <OwnerNotificationsInboxList displayedNotifications={displayedNotifications} />
      </div>
    </div>
  );
}
