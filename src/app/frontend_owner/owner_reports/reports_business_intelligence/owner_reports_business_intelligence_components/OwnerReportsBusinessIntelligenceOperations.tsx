'use client';

import { BarChart3, Activity } from 'lucide-react';
import type { OwnerReportsBIData, OwnerReportsBIMetrics, OwnerReportsBICharts } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';
import { OwnerReportsBusinessIntelligenceChart as ReactApexChart } from './OwnerReportsBusinessIntelligenceChart';

/** Original complaints category chart, open status and staff summary. */
export function OwnerReportsBusinessIntelligenceOperations({ data, metrics, charts }: { data: OwnerReportsBIData; metrics: OwnerReportsBIMetrics; charts: OwnerReportsBICharts }) {
  const { complaints, staff } = data;
  const { totalComplaints, resolvedComplaints, resolutionRate } = metrics;
  const { complaintBarOptions, complaintBarSeries } = charts;
  return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2"><BarChart3 className="w-4 h-4 text-[#2D7D9A]" /> Complaints by Category</h2>
            {typeof window !== 'undefined' && <ReactApexChart options={complaintBarOptions} series={complaintBarSeries} type="bar" height={240} />}
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-semibold text-primary flex items-center gap-2"><Activity className="w-4 h-4 text-success" /> Operations Summary</h2>
            {[
              { label: 'Total Complaints',    value: totalComplaints },
              { label: 'Resolved',            value: resolvedComplaints, color: 'text-success' },
              { label: 'Pending / Open',      value: complaints.filter(c => c.status === 'open').length, color: 'text-danger' },
              { label: 'Resolution Rate',     value: `${resolutionRate}%`, color: resolutionRate >= 80 ? 'text-success' : 'text-warning' },
              { label: 'Staff Count',         value: staff.length },
              { label: 'Active Staff',        value: staff.filter(s => s.status === 'Active').length, color: 'text-success' },
            ].map(({ label, value, color = 'text-primary' }) => (
              <div key={label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                <span className="text-secondary text-sm">{label}</span>
                <span className={`font-bold ${color}`}>{value}</span>
              </div>
            ))}
          </div>
        </div>
  );
}
