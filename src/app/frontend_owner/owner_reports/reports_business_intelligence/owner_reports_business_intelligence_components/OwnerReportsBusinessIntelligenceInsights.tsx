'use client';

import { Zap } from 'lucide-react';
import { OwnerReportsBusinessIntelligenceForecasts } from './OwnerReportsBusinessIntelligenceForecasts';
import { OwnerReportsBusinessIntelligenceGrowth } from './OwnerReportsBusinessIntelligenceGrowth';
import type { OwnerReportsBIData, OwnerReportsBIMetrics } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Original BI dashboard, heuristic forecasts and property growth suggestions; no predictive model added. */
export function OwnerReportsBusinessIntelligenceInsights({ data, metrics }: { data: OwnerReportsBIData; metrics: OwnerReportsBIMetrics }) {
  const { students } = data;
  const { totalBeds, totalRevenue, profitMargin, collectionEfficiency } = metrics;
  return (
        <div className="space-y-6">
          {/* KPI Dashboard */}
          <div className="bg-gradient-to-br from-[#1a3a4a] to-[#0d1f2a] border border-[#2D7D9A]/30 rounded-2xl p-6">
            <h2 className="text-base font-bold text-white mb-5 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#F5A623]" /> Business Intelligence Dashboard
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Revenue / Bed',    value: totalBeds > 0 ? `₹${Math.round(totalRevenue / totalBeds).toLocaleString()}` : '₹0' },
                { label: 'Avg Rent',         value: students.length > 0 ? `₹${Math.round(students.reduce((s, st) => s + st.rentAmount, 0) / students.length).toLocaleString()}` : '₹0' },
                { label: 'Profit Margin',    value: `${profitMargin}%` },
                { label: 'Collection Eff.', value: `${collectionEfficiency}%` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-card/5 border border-white/10 rounded-xl p-4">
                  <div className="text-xl font-black text-white">{value}</div>
                  <div className="text-xs text-white/60 uppercase tracking-wider mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Predictive Analytics */}
          <OwnerReportsBusinessIntelligenceForecasts metrics={metrics} />

          {/* Growth Opportunities */}
          <OwnerReportsBusinessIntelligenceGrowth data={data} />
        </div>
  );
}
