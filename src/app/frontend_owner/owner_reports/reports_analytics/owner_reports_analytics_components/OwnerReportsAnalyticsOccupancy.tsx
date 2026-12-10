import { PieChart } from 'lucide-react';
import { OCCUPANCY_STATS } from '../owner_reports_analytics_constants/OwnerReportsAnalyticsConstants';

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
            <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-secondary mb-4">Capacity Breakdown</h3>
              <div className="w-full h-8 flex rounded-full overflow-hidden mb-3 shadow-inner">
                <div className="bg-emerald-500 h-full" style={{ width: '84%' }} title="Occupied (84%)"></div>
                <div className="bg-blue-500 h-full" style={{ width: '14%' }} title="Vacant (14%)"></div>
                <div className="bg-red-500 h-full" style={{ width: '2%' }} title="Maintenance (2%)"></div>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-bold text-[var(--text-disabled)]">
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-emerald-500 rounded-sm"></div> Occupied</span>
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-sm"></div> Vacant</span>
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded-sm"></div> Maintenance</span>
              </div>
            </div>
          </div>
  );
}
