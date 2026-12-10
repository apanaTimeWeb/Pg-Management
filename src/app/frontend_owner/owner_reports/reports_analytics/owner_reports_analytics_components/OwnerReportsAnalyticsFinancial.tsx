import { BarChart3 } from 'lucide-react';
import { FINANCIAL_STATS } from '../owner_reports_analytics_constants/OwnerReportsAnalyticsConstants';
import { OwnerReportsAnalyticsFinancialBreakdown } from './OwnerReportsAnalyticsFinancialBreakdown';

/** Existing financial sample report; values are static, not measured live. */
export function OwnerReportsAnalyticsFinancial() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-emerald-500" /> Financial Reports
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {FINANCIAL_STATS.map((stat, i) => (
                <div key={i} className="bg-card p-5 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                  <div className={`absolute top-0 right-0 p-4 opacity-10 ${stat.color}`}>
                    <stat.icon className="w-16 h-16 -mr-4 -mt-4" />
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{stat.label}</p>
                  <h3 className={`text-2xl font-black ${stat.color}`}>{stat.value}</h3>
                </div>
              ))}
            </div>
            
            <OwnerReportsAnalyticsFinancialBreakdown />
          </div>
  );
}
