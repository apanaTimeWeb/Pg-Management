import type { OwnerInboxNotification } from '../owner_notifications_inbox_types/OwnerNotificationsInboxTypes';
import { OwnerNotificationsInboxChannels } from './OwnerNotificationsInboxChannels';

/** Original record display, channel metadata and unread indicator; no click handler added. */
export function OwnerNotificationsInboxCard({ notif }: { notif: OwnerInboxNotification }) {
  return (
                <div 
                  data-testid={`owner_notifications_inbox-card-item-${notif.id}`} 
                  className={`flex items-start gap-4 p-4 rounded-xl mb-1 transition-colors cursor-pointer ${notif.unread ? 'bg-blue-50/50 hover:bg-blue-50' : 'hover:bg-page'}`}
                >
                  <div className={`p-3 rounded-2xl shrink-0 ${notif.bg} ${notif.color}`}>
                    <notif.icon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className={`text-sm truncate ${notif.unread ? 'font-bold text-primary' : 'font-semibold text-primary'}`}>
                        {notif.title}
                      </h4>
                      <span className="text-xs font-semibold text-gray-400 whitespace-nowrap">{notif.time}</span>
                    </div>
                    <p className={`text-sm ${notif.unread ? 'text-secondary font-medium' : 'text-[var(--text-disabled)]'} mb-2`}>
                      {notif.desc}
                    </p>
                    
                    <OwnerNotificationsInboxChannels channels={notif.channels} />
                  </div>

                  {notif.unread && (
                    <div data-testid={`owner_notifications_inbox-card-unread-${notif.id}`} className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-2 shrink-0"></div>
                  )}
                </div>
  );
}
