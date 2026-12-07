// Source-preserved local view; live service contract is not verified.
'use client';
import { Database, History, Download, CheckCircle, AlertTriangle } from 'lucide-react';
export function SuperadminBackupsRecoveryHistoryPanel(){
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
      <History className="w-6 h-6 text-purple" /> Backup History
    </h2>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Date & Time</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Type</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Size</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/30">
          {[
            { time: 'Today, 00:00 AM', type: 'Full System (Auto)', size: '6.5 GB', status: 'Success' },
            { time: 'Yesterday, 00:00 AM', type: 'Full System (Auto)', size: '6.4 GB', status: 'Success' },
            { time: '2 Oct 2026, 14:20 PM', type: 'Database Only (Manual)', size: '245 MB', status: 'Success' },
            { time: '1 Oct 2026, 00:00 AM', type: 'Full System (Auto)', size: '0 MB', status: 'Failed', alert: true },
          ].map((log, i) => (
            <tr key={i} className="hover:bg-page motion-safe:transition-colors group">
              <td className="py-4 px-4 text-sm font-bold text-text-primary">{log.time}</td>
              <td className="py-4 px-4 text-sm text-text-secondary font-medium">{log.type}</td>
              <td className="py-4 px-4 text-sm text-text-secondary font-medium">{log.size}</td>
              <td className="py-4 px-4">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${log.alert ? 'bg-danger-bg text-danger' : 'bg-success-bg text-success'}`}>
                  {log.alert ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                  {log.status}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <button disabled title="Unavailable: verified service required" className="text-text-primary font-bold text-sm hover:underline px-2 disabled:opacity-50 disabled:hover:no-underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Download</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
 );
}
