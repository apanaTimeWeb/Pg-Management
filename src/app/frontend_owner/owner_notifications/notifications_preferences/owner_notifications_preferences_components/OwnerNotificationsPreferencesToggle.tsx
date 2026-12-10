import type { OwnerNotificationChannel } from '../owner_notifications_preferences_types/OwnerNotificationsPreferencesTypes';

/** Preserve locked Always On branch and native uncontrolled checkbox defaultChecked. */
export function OwnerNotificationsPreferencesToggle({ channel, index }: { channel: OwnerNotificationChannel; index: number }) {
  return (
                  <div>
                    {channel.locked ? (
                      <span data-testid="owner_notifications_preferences-toggle-always-on" className="px-3 py-1 bg-gray-200 text-secondary text-xs font-bold rounded-full">Always On</span>
                    ) : (
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input data-testid={`owner_notifications_preferences-toggle-${index}`} type="checkbox" className="sr-only peer" defaultChecked={channel.status} />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F5A623]"></div>
                      </label>
                    )}
                  </div>
  );
}
