// RESPONSIBILITY: Kpi Grid presentation within the owning preview capability.
'use client';
import { TrendingUp } from 'lucide-react';
import type { SuperadminDashboardOverviewPreviewInput } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/contracts/host-stubs';

export function SuperadminDashboardOverviewPreviewKpiGrid({ mainWidgets }: { mainWidgets: NonNullable<SuperadminDashboardOverviewPreviewInput['mainWidgets']> }) {
  return (
<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
         {mainWidgets.length === 0 && <p role="status" className="col-span-full rounded-xl border border-border bg-card p-6 text-text-secondary">No platform metrics available.</p>}
         {mainWidgets.map((w, i) => (
            <div key={i} className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:border-primary hover:shadow-md motion-safe:transition-all group">
               <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${w.bg} ${w.color} motion-safe:group-hover:scale-110 motion-safe:transition-transform`}>
                     <w.icon className="w-6 h-6" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-text-secondary" />
               </div>
               <div>
                  <h3 className="text-3xl font-black text-text-primary mb-1">{w.value}</h3>
                  <p className="text-sm font-bold text-text-secondary">{w.title}</p>
                  <p className="text-xs font-medium text-text-secondary mt-2">{w.trend}</p>
               </div>
            </div>
         ))}
      </div>
  );
}
