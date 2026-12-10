'use client';

import { Megaphone, AlertCircle, Bell, Send } from 'lucide-react';
import type { OwnerNoticesAnnouncementsRecord, OwnerNoticesAnnouncementsBroadcast } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsTypes';

/** Original stored notices statistics presentation. */
export function OwnerNoticesAnnouncementsStatistics({ notices, broadcastHistory }: { notices: OwnerNoticesAnnouncementsRecord[]; broadcastHistory: OwnerNoticesAnnouncementsBroadcast[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Notices',    value: notices.length,                                       color: 'text-[#2D7D9A]', bg: 'bg-[rgba(45,125,154,0.1)]', icon: Megaphone },
          { label: 'Urgent',           value: notices.filter(n => n.priority === 'high').length,    color: 'text-danger',    bg: 'bg-danger-bg',              icon: AlertCircle },
          { label: 'Important',        value: notices.filter(n => n.priority === 'medium').length,  color: 'text-warning',   bg: 'bg-warning-bg',             icon: Bell },
          { label: 'Broadcasts Sent',  value: broadcastHistory.length,                              color: 'text-success',   bg: 'bg-success-bg',             icon: Send },
        ].map(({ label, value, color, bg, icon: Icon }) => (
          <div key={label} className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${bg} mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="text-2xl font-bold text-primary">{value}</div>
            <div className="text-xs text-secondary uppercase tracking-wider mt-1">{label}</div>
          </div>
        ))}
      </div>
  );
}
