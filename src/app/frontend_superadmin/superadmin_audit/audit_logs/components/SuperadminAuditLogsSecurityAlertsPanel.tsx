'use client';

import { ShieldAlert, AlertTriangle, Search } from 'lucide-react';

/** Renders the existing securityAlerts demonstration; no live security operation is connected. */
export function SuperadminAuditLogsSecurityAlertsPanel() {
  return (
    <div className="bg-card border border-danger rounded-3xl p-4 sm:p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-danger-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-danger mb-6 border-b border-danger pb-4 flex flex-wrap items-center justify-between gap-3 relative z-10">
                <div className="flex items-center gap-2"><ShieldAlert className="w-6 h-6" /> Security Alerts</div>
                <button disabled type="button" title="Unavailable: verified service or workflow required" className="text-sm font-bold text-danger hover:bg-danger-bg px-3 py-1.5 rounded-lg motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                  Dismiss All
                </button>
              </h2>

              <div className="space-y-4 relative z-10">
                {[
                  { title: 'Multiple Failed Logins Detected', desc: '5 failed login attempts for user rahul.s@gmail.com within 2 minutes from IP 185.12.x.x (Moscow, RU). Account temporarily locked.', type: 'High', time: '10 mins ago' },
                  { title: 'Suspicious Permission Change', desc: 'Manager Vikas assigned "Delete PG" permissions to Cook Ramesh.', type: 'Critical', time: '1 hour ago' },
                  { title: 'Unusual API Usage', desc: 'Rate limit exceeded on endpoint /api/export/users by user Amit Singh.', type: 'Medium', time: '3 hours ago' },
                ].map(alert => (
                  <div key={`${alert.title}-${alert.time}`} className={`p-5 rounded-2xl border ${alert.type === 'Critical' ? 'border-danger bg-danger-bg' : alert.type === 'High' ? 'border-warning bg-warning-bg' : 'border-info bg-info-bg'} flex items-start gap-4`}>
                    <div className="shrink-0 mt-1">
                      {alert.type === 'Critical' && <ShieldAlert className="w-6 h-6 text-danger" />}
                      {alert.type === 'High' && <AlertTriangle className="w-6 h-6 text-warning" />}
                      {alert.type === 'Medium' && <Search className="w-6 h-6 text-info" />}
                    </div>
                    <div className="flex-1 min-w-0 break-words">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
                        <h3 className={`font-bold text-base ${alert.type === 'Critical' ? 'text-danger' : alert.type === 'High' ? 'text-warning' : 'text-info'}`}>{alert.title}</h3>
                        <span className="text-xs font-bold text-text-secondary">{alert.time}</span>
                      </div>
                      <p className="text-sm text-text-primary font-medium">{alert.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button disabled type="button" title="Unavailable: verified service or workflow required" className={`px-4 py-1.5 rounded-lg text-xs font-bold ${alert.type === 'Critical' ? 'bg-danger-bg text-text-primary' : alert.type === 'High' ? 'bg-warning-bg text-text-primary' : 'bg-info-bg text-text-primary'}`}>Investigate</button>
                        <button disabled type="button" title="Unavailable: verified service or workflow required" className="px-4 py-1.5 rounded-lg text-xs font-bold bg-card border border-border hover:bg-overlay text-text-secondary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Dismiss</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
  );
}
