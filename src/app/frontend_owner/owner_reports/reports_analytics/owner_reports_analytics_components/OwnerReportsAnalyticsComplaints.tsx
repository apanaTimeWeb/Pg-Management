import { Wrench } from 'lucide-react';
import { COMPLAINTS_STATS } from '../owner_reports_analytics_constants/OwnerReportsAnalyticsConstants';

/** Existing complaints sample report; values are static, not measured live. */
export function OwnerReportsAnalyticsComplaints() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-red-500" /> Complaint Analytics
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {COMPLAINTS_STATS.map((stat, i) => (
                <div key={i} className="bg-card border border-border/50 p-5 rounded-2xl text-center shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-disabled)] mb-1">{stat.label}</p>
                  <h3 className={`text-3xl font-black ${stat.color}`}>{stat.value}</h3>
                </div>
              ))}
            </div>
          </div>
  );
}
