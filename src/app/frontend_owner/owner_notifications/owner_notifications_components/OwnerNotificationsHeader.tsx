import { Bell } from 'lucide-react';

/** Original Notification Center heading and description; no leaf state. */
export function OwnerNotificationsHeader() {
  return (
    <div>
      <h1 className="flex items-center gap-2 text-page-title font-bold text-text-primary">
        <Bell size={18} strokeWidth={2} aria-hidden="true" className="text-primary-text" />
        Notification Center
      </h1>
      <p className="mt-1 text-sm text-text-secondary">Manage all your property alerts, communications, and delivery channels.</p>
    </div>
  );
}
