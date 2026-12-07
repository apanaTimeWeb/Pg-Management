// RESPONSIBILITY: Alerts Health Panels presentation within the owning preview capability.
'use client';
import { Bell, Building2, Ticket, Users, Server } from 'lucide-react';

export function SuperadminDashboardOverviewAlertsHealthPanels() {
  return (
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         
         {/* Action Alerts */}
         <div className="lg:col-span-1 bg-card border border-border p-6 rounded-3xl shadow-sm flex flex-col">
            <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-6 flex items-center gap-2"><Bell className="w-4 h-4" /> Action Alerts</h3>
            <div className="space-y-4 flex-1">
               <div className="flex items-start gap-4 p-4 bg-warning-bg border border-warning rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-card text-warning flex items-center justify-center font-bold shadow-sm shrink-0"><Building2 className="w-5 h-5"/></div>
                  <div>
                     <h4 className="font-bold text-text-primary text-sm">15 New PG Registrations</h4>
                     <p className="text-xs text-text-secondary font-medium mt-1">Pending approval and verification.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4 p-4 bg-danger-bg border border-danger rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-card text-danger flex items-center justify-center font-bold shadow-sm shrink-0"><Ticket className="w-5 h-5"/></div>
                  <div>
                     <h4 className="font-bold text-text-primary text-sm">24 Open Support Tickets</h4>
                     <p className="text-xs text-text-secondary font-medium mt-1">Require immediate administrative attention.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4 p-4 bg-purple-bg border border-purple rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-card text-purple flex items-center justify-center font-bold shadow-sm shrink-0"><Users className="w-5 h-5"/></div>
                  <div>
                     <h4 className="font-bold text-text-primary text-sm">New Owner Registrations</h4>
                     <p className="text-xs text-text-secondary font-medium mt-1">8 new owners onboarded this week.</p>
                  </div>
               </div>
            </div>
         </div>

         {/* System Health */}
         <div className="lg:col-span-2 bg-card border border-border p-6 rounded-3xl shadow-sm flex flex-col">
            <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-6 flex items-center gap-2"><Server className="w-4 h-4" /> System Health Status</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 flex-1">
               {[
                  { name: 'App Servers', status: 'Healthy', val: '99.9% Uptime', color: 'text-success', bg: 'bg-success' },
                  { name: 'Database', status: 'Healthy', val: '24ms latency', color: 'text-success', bg: 'bg-success' },
                  { name: 'Storage', status: 'Warning', val: '85% Capacity', color: 'text-warning', bg: 'bg-warning' },
                  { name: 'API Gateway', status: 'Healthy', val: '1.2k req/s', color: 'text-success', bg: 'bg-success' },
                  { name: 'Payment Gateway', status: 'Healthy', val: 'Razorpay OK', color: 'text-success', bg: 'bg-success' },
                  { name: 'Notifications (SMS)', status: 'Degraded', val: 'Queue delayed', color: 'text-danger', bg: 'bg-danger' },
               ].map((sys, i) => (
                  <div key={i} className="flex flex-col gap-2 p-4 bg-bg-page border border-border rounded-2xl">
                     <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-text-primary">{sys.name}</span>
                        <div className={`w-2 h-2 rounded-full ${sys.bg} motion-safe:animate-pulse`}></div>
                     </div>
                     <span className={`text-xs font-bold ${sys.color}`}>{sys.status}</span>
                     <span className="text-xs font-bold text-text-secondary mt-1">{sys.val}</span>
                  </div>
               ))}
            </div>
         </div>

      </div>
  );
}
