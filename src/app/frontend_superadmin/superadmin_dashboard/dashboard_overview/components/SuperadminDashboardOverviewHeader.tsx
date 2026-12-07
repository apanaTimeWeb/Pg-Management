// RESPONSIBILITY: Header presentation within the owning preview capability.
'use client';
import { Activity, RefreshCcw, Download } from 'lucide-react';

export function SuperadminDashboardOverviewHeader({ filterPeriod, onPeriodChange }: { filterPeriod: string; onPeriodChange: (value: string) => void }) {
  return (
    <>
<div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Activity className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <Activity className="w-8 h-8" /> Platform Overview
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Welcome back, Superadmin. Here is what's happening across your PG ecosystem today.
            </p>
          </div>
          <div className="flex gap-3">
            <select 
               className="bg-page backdrop-blur text-text-primary border border-border px-4 py-3 rounded-xl font-bold outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
               aria-label="Preview reporting period"
               aria-describedby="superadmin-dashboard-period-note"
               value={filterPeriod}
               onChange={(e) => onPeriodChange(e.target.value)}
            >
               <option className="text-text-primary">Today</option>
               <option className="text-text-primary">This Week</option>
               <option className="text-text-primary">This Month</option>
               <option className="text-text-primary">This Year</option>
            </select>
            <button disabled type="button" className="bg-page backdrop-blur text-text-primary border border-border p-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Refresh Dashboard" aria-label="Refresh Dashboard"><RefreshCcw className="w-5 h-5"  aria-hidden="true"/></button>
            <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <Download className="w-5 h-5" /> Export Report
            </button>
          </div>
        </div>
      </div>

      <p id="superadmin-dashboard-period-note" className="text-sm text-text-secondary">Reporting period is a preview selection only; sample metrics do not change because a reporting service is not connected.</p>
    </>
  );
}
