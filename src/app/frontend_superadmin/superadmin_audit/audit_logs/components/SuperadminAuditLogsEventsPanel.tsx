'use client';

import { History, Search, Filter, Eye } from 'lucide-react';

/** Renders the existing auditLogs demonstration; no live security operation is connected. */
export function SuperadminAuditLogsEventsPanel({ search, onSearchChange }: { search: string; onSearchChange: (value: string) => void }) {
  const query = search.trim().toLowerCase();
  const visibleLogs = [
                  { who: 'Superadmin (Rahul)', action: 'Changed Plan', pg: 'ABC Hostel', old: 'Basic', new: 'Pro', time: '02 Oct 2026, 10:32 PM', ip: '45.112.x.x', device: 'Windows / Chrome' },
                  { who: 'Owner (Amit Singh)', action: 'Deleted Tenant', pg: 'Sunshine PG', old: 'Tenant ID: 145', new: 'Deleted', time: '02 Oct 2026, 09:15 PM', ip: '102.45.x.x', device: 'iPhone / Safari' },
                  { who: 'Manager (Vikas)', action: 'Updated Rent', pg: 'Blue Lagoon', old: '₹5,000', new: '₹5,500', time: '01 Oct 2026, 11:45 AM', ip: '27.100.x.x', device: 'Android / Chrome' },
                ].filter(log => [log.who, log.action, log.pg].some(value => value.toLowerCase().includes(query)));
  return (
    <div className="bg-card border border-border rounded-3xl p-4 sm:p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6 mb-6 relative z-10">
                <h2 className="text-xl font-black text-text-primary flex items-center gap-2">
                  <History className="w-6 h-6 text-info" /> Audit Logs
                </h2>
                <div className="flex flex-wrap gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="search" aria-label="Search sample audit logs" value={search} onChange={event => onSearchChange(event.target.value)} placeholder="Search by Who, What, PG..." className="pl-9 pr-4 py-2 bg-page border border-border rounded-xl text-sm focus:ring-2 focus:ring-border-focus font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                  </div>
                  <button disabled type="button" aria-label="Audit log filters unavailable" title="Unavailable: verified service or workflow required" className="p-2 border border-border bg-page rounded-xl text-text-secondary hover:text-text-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Filter className="w-4 h-4"  aria-hidden="true"/></button>
                </div>
              </div>

              <div className="space-y-4 relative z-10">
                {visibleLogs.length === 0 && <p role="status" className="rounded-xl border border-border p-6 text-center text-text-secondary">No matching sample audit logs.</p>}
                {visibleLogs.map(log => (
                  <div key={`${log.who}-${log.time}-${log.action}`} className="bg-page border border-border rounded-2xl p-5 hover:border-info motion-safe:transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3 border-b border-border pb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-info-bg text-info flex items-center justify-center font-bold">{log.who.charAt(0)}</div>
                        <div>
                          <p className="font-bold text-text-primary text-sm">{log.who}</p>
                          <p className="text-xs text-text-secondary font-medium">{log.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="bg-info-bg text-info px-3 py-1 rounded-lg text-xs font-bold">{log.action}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mt-3">
                      <div>
                        <p className="text-xs text-text-secondary uppercase font-bold tracking-wider mb-1">PG Property</p>
                        <p className="font-medium text-text-primary">{log.pg}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-text-secondary uppercase font-bold tracking-wider mb-1">Changes Made</p>
                        <p className="font-medium text-text-primary flex items-center gap-2">
                          <span className="line-through text-danger">{log.old}</span> → <span className="text-success">{log.new}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <button disabled type="button" title="Unavailable: verified service or workflow required" className="text-info font-bold text-xs hover:underline flex items-center justify-end gap-1 w-full focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Eye className="w-3 h-3" /> Details</button>
                        <p className="text-[10px] text-text-secondary mt-1">{log.device} • {log.ip}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
  );
}
