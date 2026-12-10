import { Bell } from 'lucide-react';

/** Role header decoration only. Original static dot and inert button; no Inbox binding. */
export function OwnerNavigationNotificationBell() {
  return (
    <button data-testid="owner_navigation-header-notifications" className="p-2 text-white/80 hover:text-white hover:bg-card/10 rounded-full transition-colors relative" title="Notifications">
      <Bell className="w-5 h-5" />
      <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-[#1A3A5C]"></span>
    </button>
  );
}
