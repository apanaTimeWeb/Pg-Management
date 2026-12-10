'use client';

import { Send } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import type { OwnerNoticesAnnouncementsChannels } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsTypes';
import { CHANNEL_ICONS } from '../owner_notices_announcements_constants/OwnerNoticesAnnouncementsConstants';

/** Original stored notices broadcast presentation. */
export function OwnerNoticesAnnouncementsBroadcast({ broadcastMsg, setBroadcastMsg, broadcastChannels, setBroadcastChannels, sendBroadcast, broadcasting }: { broadcastMsg: string; setBroadcastMsg: (value: string) => void; broadcastChannels: OwnerNoticesAnnouncementsChannels; setBroadcastChannels: Dispatch<SetStateAction<OwnerNoticesAnnouncementsChannels>>; sendBroadcast: () => void; broadcasting: boolean }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="text-base font-bold text-primary mb-4 flex items-center gap-2">
          <Send className="w-4 h-4 text-[#F5A623]" /> Broadcast Message
        </h2>
        <textarea value={broadcastMsg} onChange={e => setBroadcastMsg(e.target.value)}
          rows={3} placeholder="Type your broadcast message to all tenants..."
          className="w-full bg-input border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none focus:border-[#2D7D9A] transition-colors resize-none mb-4" />
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <span className="text-xs font-semibold text-secondary uppercase tracking-wider">Channels:</span>
          {Object.entries(broadcastChannels).map(([channel, checked]) => {
            const Icon = CHANNEL_ICONS[channel];
            return (
              <label key={channel} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={checked} onChange={e => setBroadcastChannels(prev => ({ ...prev, [channel]: e.target.checked }))}
                  className="w-4 h-4 accent-[#2D7D9A] cursor-pointer" />
                <Icon className="w-4 h-4 text-secondary" />
                <span className="text-sm text-primary capitalize">{channel === 'sms' ? 'SMS' : channel === 'push' ? 'Push' : channel}</span>
              </label>
            );
          })}
        </div>
        <button onClick={sendBroadcast} disabled={broadcasting || !broadcastMsg.trim()}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#F5A623] text-black rounded-lg text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-50 shadow-md">
          <Send className="w-4 h-4" /> {broadcasting ? 'Sending...' : 'Send Broadcast'}
        </button>
      </div>
  );
}
