'use client';

import { Monitor, UserX } from 'lucide-react';

/** Renders the existing activeSessions demonstration; no live security operation is connected. */
export function SuperadminAuditLogsActiveSessionsPanel() {
  return (
    <div className="bg-card border border-border rounded-3xl p-4 sm:p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-primary-subtle rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex flex-wrap items-center justify-between gap-3 relative z-10">
                <div className="flex items-center gap-2"><Monitor className="w-6 h-6 text-text-primary" /> Active User Sessions</div>
                <div className="flex items-center gap-2 text-sm font-bold text-text-primary bg-primary-subtle px-3 py-1.5 rounded-xl border border-primary">
                   3 sample sessions
                </div>
              </h2>
              
              <p role="status" className="relative z-10 mb-4 text-sm text-text-secondary">Illustrative sessions only; actual online counts and IP addresses are unavailable.</p>
              <div className="grid grid-cols-1 gap-4 relative z-10">
                {[
                  { user: 'Rahul Sharma (Owner)', role: 'Owner', device: 'Windows 11 / Chrome', ip: '192.0.x.x', loginTime: 'Today, 10:00 AM', lastActive: '2 mins ago' },
                  { user: 'Neha Verma (Student)', role: 'Student', device: 'iPhone 13 / App', ip: '198.51.x.x', loginTime: 'Today, 08:30 AM', lastActive: 'Active Now' },
                  { user: 'Vikas Kumar (Manager)', role: 'Manager', device: 'MacBook Air / Safari', ip: '203.0.x.x', loginTime: 'Yesterday, 09:00 AM', lastActive: '5 mins ago' },
                ].map(session => (
                  <div key={`${session.user}-${session.loginTime}`} className="p-5 bg-page border border-border rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary motion-safe:transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-card border border-border rounded-xl flex items-center justify-center font-bold text-lg text-text-primary shadow-sm">
                        {session.user.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-text-primary text-sm">{session.user} <span className="text-xs font-bold bg-overlay px-2 py-0.5 rounded text-text-secondary ml-2">{session.role}</span></h3>
                        <p className="text-xs text-text-secondary font-medium mt-1">Device: {session.device} • IP: {session.ip}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end gap-6 min-w-0 flex-wrap">
                      <div className="text-left md:text-right">
                        <p className="text-xs text-text-secondary uppercase font-bold tracking-wider mb-1">Last Active</p>
                        <p className={`text-sm font-bold ${session.lastActive === 'Active Now' ? 'text-success' : 'text-text-primary'}`}>{session.lastActive}</p>
                      </div>
                      <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-danger-bg text-danger hover:bg-danger-bg hover:text-text-primary px-4 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-sm text-xs border border-transparent hover:border-danger focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                        <UserX className="w-4 h-4" /> Force Logout
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
  );
}
