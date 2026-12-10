import Link from 'next/link';
import { OWNER_NOTIFICATIONS_DOMAIN_LINKS } from '../owner_notifications_constants/OwnerNotificationsNavigation';

/** Existing links and styling; no new tab state or query contract. */
export function OwnerNotificationsNavigation() {
  return (
    <nav aria-label="Notification Center" className="flex flex-wrap gap-2 rounded-lg bg-overlay p-1">
      {OWNER_NOTIFICATIONS_DOMAIN_LINKS.map(({ label, href }) => (
        <Link key={href} data-testid={href === OWNER_NOTIFICATIONS_DOMAIN_LINKS[0].href ? 'owner_notifications-navigation-inbox' : 'owner_notifications-navigation-preferences'} className="rounded-md px-4 py-2 text-text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus-ring" href={href}>{label}</Link>
      ))}
    </nav>
  );
}
