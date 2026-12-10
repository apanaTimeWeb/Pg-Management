import { LineChart } from 'lucide-react';
import type { OwnerReportsAnalyticsTab } from '../owner_reports_analytics_types/OwnerReportsAnalyticsTypes';

/** Attendance and Inventory retain the original placeholder presentation. */
export function OwnerReportsAnalyticsPlaceholder({ activeTab }: { activeTab: OwnerReportsAnalyticsTab }) {
  return (
    <div className="animate-in fade-in zoom-in-95 duration-500 pt-16 pb-24 flex flex-col items-center justify-center text-center bg-card rounded-2xl border border-border/50">
            <div className="w-16 h-16 bg-page rounded-full flex items-center justify-center mb-4 border border-border/50">
              <LineChart className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-primary mb-2 capitalize">{activeTab} Reports</h2>
            <p className="text-[var(--text-disabled)] max-w-sm">Rich data visualization and tables for {activeTab} will be populated here.</p>
          </div>
  );
}
