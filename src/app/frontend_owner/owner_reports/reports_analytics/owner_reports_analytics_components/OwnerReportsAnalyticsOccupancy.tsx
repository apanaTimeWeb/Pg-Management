import { PieChart } from 'lucide-react';
import { OCCUPANCY_STATS } from '../owner_reports_analytics_constants/OwnerReportsAnalyticsConstants';
import { OwnerReportsAnalyticsCapacityChart } from './OwnerReportsAnalyticsCapacityChart';

/** Existing occupancy sample report; values are static, not measured live. */
export function OwnerReportsAnalyticsOccupancy() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-blue-500" /> Occupancy Reports
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {OCCUPANCY_STATS.map((stat, i) => (
                <div key={i} className={`p-4 rounded-2xl ${stat.bg} border border-white/50 shadow-sm flex flex-col justify-center items-center text-center hover:scale-105 transition-transform`}>
                  <p className="text-xs font-bold text-[var(--text-disabled)] uppercase tracking-wider mb-1">{stat.label}</p>
                  <h3 className={`text-2xl font-black ${stat.color}`}>{stat.value}</h3>
                </div>
              ))}
            </div>
            {/* Visual Bar Mockup */}
            <OwnerReportsAnalyticsCapacityChart />
          </div>
  );
}
