// RESPONSIBILITY: Subscription Financial Panels presentation within the owning preview capability.
'use client';
import { Package, CreditCard, AlertCircle } from 'lucide-react';
import type { SuperadminDashboardOverviewPreviewInput } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/contracts/host-stubs';

export function SuperadminDashboardOverviewSubscriptionFinancialPanels({ subWidgets, revenueWidgets }: { subWidgets: NonNullable<SuperadminDashboardOverviewPreviewInput['subWidgets']>; revenueWidgets: NonNullable<SuperadminDashboardOverviewPreviewInput['revenueWidgets']> }) {
  return (
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         
         {/* Subscriptions Mini Cards */}
         <div className="lg:col-span-1 space-y-6">
            <div className="bg-card border border-border p-6 rounded-3xl shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5"><Package className="w-24 h-24"/></div>
               <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">Subscription Overview</h3>
               <div className="grid grid-cols-2 gap-4 relative z-10">
                  {subWidgets.length === 0 && <p role="status" className="col-span-full p-4 text-sm text-text-secondary">No subscription metrics available.</p>}
                  {subWidgets.map((w, i) => (
                     <div key={i} className="bg-bg-page border border-border p-4 rounded-2xl">
                        <div className="text-2xl font-black text-text-primary mb-1 flex items-center gap-2">
                           {w.value} {w.alert && <AlertCircle className="w-4 h-4 text-warning" />}
                        </div>
                        <div className="text-xs font-bold text-text-primary">{w.title}</div>
                        <div className="text-[10px] font-bold text-text-secondary uppercase mt-1">{w.label}</div>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Financial Overview Mini Cards */}
         <div className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border p-6 rounded-3xl shadow-sm relative overflow-hidden h-full">
               <div className="absolute bottom-0 right-0 p-4 opacity-5"><CreditCard className="w-32 h-32"/></div>
               <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4 flex items-center justify-between">
                  Financial Overview <span className="text-xs font-bold text-text-primary lowercase bg-primary-subtle px-2 py-0.5 rounded">This Month</span>
               </h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[calc(100%-2rem)] relative z-10">
                  {revenueWidgets.length === 0 && <p role="status" className="col-span-full p-4 text-sm text-text-secondary">No financial metrics available.</p>}
                  {revenueWidgets.map((w, i) => (
                     <div key={i} className="bg-bg-page border border-border p-4 rounded-2xl flex flex-col justify-center">
                        <div className={`text-xl md:text-2xl font-black mb-1 ${w.color}`}>{w.value}</div>
                        <div className="text-xs font-bold text-text-primary">{w.title}</div>
                        <div className="text-[10px] font-bold text-text-secondary uppercase mt-1">{w.label}</div>
                     </div>
                  ))}
               </div>
            </div>
         </div>

      </div>
  );
}
