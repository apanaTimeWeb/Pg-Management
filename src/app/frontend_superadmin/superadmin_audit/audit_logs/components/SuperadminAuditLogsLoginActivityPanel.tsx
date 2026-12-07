'use client';

import { LogIn, MonitorSmartphone, MapPin } from 'lucide-react';

/** Renders the existing loginActivity demonstration; no live security operation is connected. */
export function SuperadminAuditLogsLoginActivityPanel() {
  return (
    <div className="bg-card border border-border rounded-3xl p-4 sm:p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
              
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <LogIn className="w-6 h-6 text-success" /> Login Activity
              </h2>

              <div role="region" aria-label="Login activity table scroll area" tabIndex={0} className="overflow-x-auto relative z-10 focus-visible:ring-2 focus-visible:ring-border-focus">
                <table aria-label="Sample login activity" className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">User</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Event</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Device & IP</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Location</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { user: 'Rahul Sharma (Owner)', event: 'Successful Login', device: 'Windows 11 / Chrome (45.112.x.x)', loc: 'Mumbai, India', time: '10 mins ago', success: true },
                      { user: 'Amit Singh (Owner)', event: 'Failed Login (Wrong Password)', device: 'iPhone 14 / Safari (102.45.x.x)', loc: 'Delhi, India', time: '1 hour ago', success: false },
                      { user: 'Vikas (Manager)', event: 'Logout', device: 'Android / Chrome (27.100.x.x)', loc: 'Pune, India', time: '3 hours ago', success: true, neutral: true },
                      { user: 'Unknown', event: 'Failed Login (Invalid User)', device: 'Unknown / Bot (185.12.x.x)', loc: 'Moscow, Russia', time: '5 hours ago', success: false },
                    ].map(log => (
                      <tr key={`${log.user}-${log.event}-${log.time}`} className="hover:bg-bg-page motion-safe:transition-colors">
                        <td className="py-4 px-4 text-sm font-bold text-text-primary">{log.user}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${log.success && !log.neutral ? 'bg-success-bg text-success' : log.neutral ? 'bg-overlay text-text-secondary' : 'bg-danger-bg text-danger'}`}>
                            {log.event}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-sm text-text-secondary font-medium">
                          <div className="flex items-center gap-2"><MonitorSmartphone className="w-3.5 h-3.5" /> {log.device}</div>
                        </td>
                        <td className="py-4 px-4 text-sm text-text-secondary font-medium">
                          <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> {log.loc}</div>
                        </td>
                        <td className="py-4 px-4 text-sm text-text-secondary">{log.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
  );
}
