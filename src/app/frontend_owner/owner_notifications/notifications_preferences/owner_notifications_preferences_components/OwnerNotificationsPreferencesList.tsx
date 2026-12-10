import { NOTIFICATION_CHANNELS } from '../owner_notifications_preferences_constants/OwnerNotificationsPreferencesConstants';
import { OwnerNotificationsPreferencesCard } from './OwnerNotificationsPreferencesCard';

/** Original order and positional keys. */
export function OwnerNotificationsPreferencesList() {
  return (
            <div className="space-y-6">
              {NOTIFICATION_CHANNELS.map((channel, idx) => (
                <OwnerNotificationsPreferencesCard key={idx} channel={channel} index={idx} />
              ))}
            </div>
  );
}
