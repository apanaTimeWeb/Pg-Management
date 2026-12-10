'use client';

import { useState } from 'react';
import { MOCK_NOTIFICATIONS } from '../owner_notifications_inbox_constants/OwnerNotificationsInboxConstants';

/** Original local filter only; unread fixtures remain immutable in the viewer. */
export function useOwnerNotificationsInbox() {
  const [filterUnread, setFilterUnread] = useState(false);

  const displayedNotifications = filterUnread 
    ? MOCK_NOTIFICATIONS.filter(n => n.unread)
    : MOCK_NOTIFICATIONS;
  return { filterUnread, setFilterUnread, displayedNotifications };
}
