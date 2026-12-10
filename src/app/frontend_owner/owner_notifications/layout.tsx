import type { ReactNode } from 'react';
import { OwnerNotificationsHeader } from './owner_notifications_components/OwnerNotificationsHeader';
import { OwnerNotificationsNavigation } from './owner_notifications_components/OwnerNotificationsNavigation';

/** Pure domain shell; the Inbox and Preferences leaves own all feature state. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <OwnerNotificationsHeader />
        <OwnerNotificationsNavigation />
      </div>
      {children}
    </div>
  );
}
