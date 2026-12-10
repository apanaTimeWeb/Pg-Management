import type { OwnerNotificationChannel } from '../owner_notifications_preferences_types/OwnerNotificationsPreferencesTypes';
import { OwnerNotificationsPreferencesToggle } from './OwnerNotificationsPreferencesToggle';

/** Original channel card presentation and control. */
export function OwnerNotificationsPreferencesCard({ channel, index }: { channel: OwnerNotificationChannel; index: number }) {
  return (
                <div data-testid={`owner_notifications_preferences-card-${index}`} className="flex items-center justify-between p-5 border border-border/50 rounded-2xl hover:border-border transition-colors bg-page/30">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-card shadow-sm border border-border/50 ${channel.color}`}>
                      <channel.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{channel.name}</h3>
                      <p className="text-xs text-[var(--text-disabled)] mt-0.5">{channel.desc}</p>
                    </div>
                  </div>
                  
                  <OwnerNotificationsPreferencesToggle channel={channel} index={index} />
                </div>
  );
}
