// Source-preserved local view; live service contract is not verified.
'use client';
import { Smartphone, Clock, Monitor, AlertTriangle, CheckCircle, LogOut } from 'lucide-react';
export function SuperadminProfileAccountSessionsPanel(){
 return (
  <div className="space-y-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
    <p role="status" className="text-sm text-text-secondary">Sample sessions and login history, not your actual devices or sign-ins. Revocation is unavailable.</p>
    
    {/* Example Active Sessions */}
    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
      <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Monitor className="w-6 h-6 text-info" /> Active Sessions
        </div>
        <button type="button" disabled title="Unavailable: verified service required" className="text-sm font-bold text-danger hover:bg-danger-bg px-3 py-1.5 rounded-lg motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          Logout All Other Devices
        </button>
      </h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-info-bg border border-info rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-info-bg text-info rounded-lg"><Monitor className="w-5 h-5" /></div>
            <div>
              <p className="font-bold text-text-primary">Windows 11 • Chrome Browser</p>
              <p className="text-xs text-text-secondary font-medium mt-0.5">IP: 192.168.1.45 • Mumbai, India</p>
            </div>
          </div>
          <span className="text-xs font-bold text-success bg-success-bg px-3 py-1 rounded-full flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> Sample current session
          </span>
        </div>
        <div className="flex items-center justify-between p-4 bg-page border border-border rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-card border border-border text-text-secondary rounded-lg"><Smartphone className="w-5 h-5" /></div>
            <div>
              <p className="font-bold text-text-primary">iPhone 14 Pro • Safari</p>
              <p className="text-xs text-text-secondary font-medium mt-0.5">IP: 112.196.25.10 • Delhi, India</p>
            </div>
          </div>
          <button type="button" disabled title="Unavailable: verified service required" className="text-xs font-bold text-danger hover:bg-danger-bg px-3 py-1 rounded-full motion-safe:transition-colors border border-transparent hover:border-danger flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <LogOut className="w-3 h-3" /> Revoke
          </button>
        </div>
      </div>
    </div>

    {/* Login History */}
    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
      <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
        <Clock className="w-6 h-6 text-warning" /> Example Login History
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Date & Time</th>
              <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Device & Browser</th>
              <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">IP Address</th>
              <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              { time: 'Today, 10:35 AM', device: 'Windows 11 • Chrome', ip: '192.168.1.45', status: 'Success' },
              { time: 'Yesterday, 08:15 PM', device: 'iPhone 14 Pro • Safari', ip: '112.196.25.10', status: 'Success' },
              { time: '2 Oct 2026, 11:20 AM', device: 'MacBook Pro • Firefox', ip: '45.112.89.2', status: 'Failed', alert: true },
              { time: '1 Oct 2026, 09:00 AM', device: 'Windows 11 • Chrome', ip: '192.168.1.45', status: 'Success' },
            ].map((log, i) => (
              <tr key={i} className="hover:bg-page motion-safe:transition-colors group">
                <td className="py-3 px-4 text-sm font-medium text-text-primary">{log.time}</td>
                <td className="py-3 px-4 text-sm text-text-secondary">{log.device}</td>
                <td className="py-3 px-4 text-sm text-text-secondary">{log.ip}</td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${log.alert ? 'bg-danger-bg text-danger' : 'bg-success-bg text-success'}`}>
                    {log.alert ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

  </div>
 );
}
