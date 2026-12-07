'use client';
import { Activity } from 'lucide-react';

export function SuperadminAnalyticsReportsOperationalPreview() {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-danger-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <Activity className="w-6 h-6 text-danger" /> Operational Metrics
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                <div className="p-5 rounded-2xl border border-border bg-page text-center">
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Support Tickets</p>
                  <h3 className="text-2xl font-black text-info">342</h3>
                  <p className="text-xs text-text-secondary font-bold mt-1">12 Pending</p>
                </div>
                <div className="p-5 rounded-2xl border border-border bg-page text-center">
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Complaints (Users)</p>
                  <h3 className="text-2xl font-black text-danger">1,205</h3>
                  <p className="text-xs text-danger font-bold mt-1">Needs attention</p>
                </div>
                <div className="p-5 rounded-2xl border border-border bg-page text-center">
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Daily Logins</p>
                  <h3 className="text-2xl font-black text-text-primary">28.4k</h3>
                  <p className="text-xs text-success font-bold mt-1">Avg per day</p>
                </div>
                <div className="p-5 rounded-2xl border border-border bg-page text-center">
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">System Uptime</p>
                  <h3 className="text-2xl font-black text-success">99.9%</h3>
                  <p className="text-xs text-text-secondary font-bold mt-1">Last 30 days</p>
                </div>
              </div>
            </div>
  );
}
