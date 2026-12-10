'use client';

import type { OwnerNoticesAnnouncementsBroadcast } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsTypes';

/** Original stored notices history presentation. */
export function OwnerNoticesAnnouncementsHistory({ broadcastHistory }: { broadcastHistory: OwnerNoticesAnnouncementsBroadcast[] }) {
  return (
    <>
{broadcastHistory.length > 0 && (
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <h2 className="text-base font-semibold text-primary">Broadcast History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-page">
                  {['Date', 'Message', 'Channels', 'Delivered', 'Status'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-secondary uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {broadcastHistory.map(b => (
                  <tr key={b.id} className="border-b border-border hover:bg-page/50">
                    <td className="px-4 py-3 text-xs text-secondary whitespace-nowrap">{new Date(b.sentAt).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-primary max-w-[200px]"><div className="truncate">{b.message}</div></td>
                    <td className="px-4 py-3 text-secondary text-xs">{b.channels?.join(', ')}</td>
                    <td className="px-4 py-3 text-primary font-medium">{b.deliveredCount}</td>
                    <td className="px-4 py-3"><span className="text-xs font-semibold text-success bg-success-bg px-2 py-0.5 rounded-full">✅ {b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
