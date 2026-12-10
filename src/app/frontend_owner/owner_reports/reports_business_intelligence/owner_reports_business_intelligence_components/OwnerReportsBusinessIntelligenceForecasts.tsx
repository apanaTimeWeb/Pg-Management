import { Clock, TrendingUp } from 'lucide-react';
import type { OwnerReportsBIMetrics } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Existing heuristic forecasts; retain +5/+8 occupancy caps and 1.05/3.2 revenue multipliers. */
export function OwnerReportsBusinessIntelligenceForecasts({ metrics }: { metrics: OwnerReportsBIMetrics }) {
  const { occupancyRate, totalRevenue } = metrics;
  return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <h2 className="text-sm font-bold text-primary flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2D7D9A]" /> Occupancy Forecast
              </h2>
              {[
                { period: 'Current',         occ: occupancyRate,                           color: 'bg-[#2D7D9A]' },
                { period: 'Next Month (Est.)',occ: Math.min(100, occupancyRate + 5),        color: 'bg-[#48A9C5]' },
                { period: 'Next Quarter',    occ: Math.min(100, occupancyRate + 8),         color: 'bg-success' },
              ].map(({ period, occ, color }) => (
                <div key={period}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-secondary">{period}</span>
                    <span className="text-primary font-bold">{occ}%</span>
                  </div>
                  <div className="w-full bg-input rounded-full h-2">
                    <div className={`h-2 rounded-full ${color} transition-all duration-700`} style={{ width: `${occ}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <h2 className="text-sm font-bold text-primary flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-success" /> Revenue Forecast
              </h2>
              {[
                { period: 'Current Month',   rev: totalRevenue },
                { period: 'Next Month (Est.)',rev: Math.round(totalRevenue * 1.05) },
                { period: 'Next Quarter',    rev: Math.round(totalRevenue * 3.2) },
              ].map(({ period, rev }) => (
                <div key={period} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                  <span className="text-secondary text-sm">{period}</span>
                  <span className="font-bold text-success">₹{(rev / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
          </div>
  );
}
