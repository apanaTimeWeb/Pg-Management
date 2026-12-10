import { Building2, DollarSign, Target, Star, ArrowUp, ArrowDown } from 'lucide-react';
import type { OwnerReportsBIMetrics } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Original four hero cards and trend thresholds. */
export function OwnerReportsBusinessIntelligenceKpis({ metrics }: { metrics: OwnerReportsBIMetrics }) {
  const { occupancyRate, occupiedBeds, totalBeds, totalRevenue, pendingRevenue, collectionEfficiency, resolutionRate, resolvedComplaints, totalComplaints } = metrics;
  return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Building2,   label: 'Occupancy Rate',     value: `${occupancyRate}%`,                 sub: `${occupiedBeds}/${totalBeds} beds`,   color: 'text-[#2D7D9A]', bg: 'bg-[rgba(45,125,154,0.1)]', trend: occupancyRate >= 80 ? 'up' : 'down' },
          { icon: DollarSign,  label: 'Revenue Collected',  value: `₹${(totalRevenue / 1000).toFixed(0)}K`, sub: `₹${(pendingRevenue/1000).toFixed(0)}K pending`, color: 'text-success', bg: 'bg-success-bg', trend: 'up' },
          { icon: Target,      label: 'Collection Eff.',    value: `${collectionEfficiency}%`,           sub: 'Of invoices paid',                   color: 'text-warning',   bg: 'bg-warning-bg',             trend: collectionEfficiency >= 80 ? 'up' : 'down' },
          { icon: Star,        label: 'Resolution Rate',    value: `${resolutionRate}%`,                 sub: `${resolvedComplaints}/${totalComplaints} resolved`, color: 'text-success', bg: 'bg-success-bg', trend: 'up' },
        ].map(({ icon: Icon, label, value, sub, color, bg, trend }) => (
          <div key={label} className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors group">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${bg}`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              {trend === 'up'
                ? <ArrowUp className="w-4 h-4 text-success opacity-0 group-hover:opacity-100 transition-opacity" />
                : <ArrowDown className="w-4 h-4 text-danger opacity-0 group-hover:opacity-100 transition-opacity" />
              }
            </div>
            <div className={`text-2xl font-bold ${color}`}>{value}</div>
            <div className="text-xs text-secondary uppercase tracking-wider mt-1">{label}</div>
            <div className="text-xs text-secondary/60 mt-1">{sub}</div>
          </div>
        ))}
      </div>
  );
}
