import { AppWindow, Mail, Smartphone, MessageCircle, Bell } from 'lucide-react';

/** Existing channel icon switch and fallback; display only. */
export function OwnerNotificationsInboxChannels({ channels }: { channels: string[] }) {
  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'in-app': return <AppWindow className="w-3 h-3" />;
      case 'email': return <Mail className="w-3 h-3" />;
      case 'sms': return <Smartphone className="w-3 h-3" />;
      case 'whatsapp': return <MessageCircle className="w-3 h-3 text-green-500" />;
      case 'push': return <Bell className="w-3 h-3" />;
      default: return null;
    }
  };
  return (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-1">Delivered Via:</span>
                      {channels.map(channel => (
                        <div key={channel} className="bg-card border border-border p-1 rounded-md shadow-sm tooltip-trigger" title={channel}>
                          {getChannelIcon(channel)}
                        </div>
                      ))}
                    </div>
  );
}
