import { UtensilsCrossed } from 'lucide-react';
import { MESS_STATS } from '../owner_reports_analytics_constants/OwnerReportsAnalyticsConstants';

/** Existing mess sample report; values are static, not measured live. */
export function OwnerReportsAnalyticsMess() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-orange-500" /> Mess & Food Analytics
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {MESS_STATS.map((stat, i) => (
                <div key={i} className={`p-5 rounded-2xl ${stat.bg} flex flex-col items-center justify-center text-center`}>
                  <span className="text-2xl mb-2">{stat.icon}</span>
                  <p className="text-xs font-bold uppercase tracking-wider text-secondary">{stat.label}</p>
                  <h3 className="text-xl font-black text-primary mt-1">{stat.value}</h3>
                </div>
              ))}
            </div>
          </div>
  );
}
