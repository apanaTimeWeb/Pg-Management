import { Users, Activity } from 'lucide-react';
import { STUDENT_STATS } from '../owner_reports_analytics_constants/OwnerReportsAnalyticsConstants';

/** Existing student sample report; values are static, not measured live. */
export function OwnerReportsAnalyticsStudent() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-500" /> Student Reports
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              {STUDENT_STATS.map((stat, i) => (
                <div key={i} className={`p-4 rounded-xl border border-white/50 text-center ${stat.bg}`}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-1 text-secondary">{stat.label}</p>
                  <h3 className={`text-2xl font-black ${stat.color}`}>{stat.value}</h3>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border/50 rounded-2xl p-6 text-center text-[var(--text-disabled)]">
              <Activity className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p>Detailed tabular student status report will render here.</p>
            </div>
          </div>
  );
}
