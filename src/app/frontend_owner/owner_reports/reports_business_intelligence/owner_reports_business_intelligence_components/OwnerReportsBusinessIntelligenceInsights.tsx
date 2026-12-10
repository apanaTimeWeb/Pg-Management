'use client';

import { Zap, Clock, TrendingUp, Target } from 'lucide-react';
import type { OwnerReportsBIData, OwnerReportsBIMetrics } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Original BI dashboard, heuristic forecasts and property growth suggestions; no predictive model added. */
export function OwnerReportsBusinessIntelligenceInsights({ data, metrics }: { data: OwnerReportsBIData; metrics: OwnerReportsBIMetrics }) {
  const { students, properties, beds } = data;
  const { totalBeds, totalRevenue, profitMargin, collectionEfficiency, occupancyRate } = metrics;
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

          {/* Growth Opportunities */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="text-sm font-bold text-primary mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-[#F5A623]" /> Growth Opportunities
            </h2>
            <div className="space-y-3">
              {properties.map(prop => {
                const pBeds = beds.filter(b => b.propertyId === prop.id);
                const pOccupied = pBeds.filter(b => b.status === 'Occupied');
                const pRate = pBeds.length > 0 ? Math.round((pOccupied.length / pBeds.length) * 100) : 0;
                const isUnderperforming = pRate < 75;
                return (
                  <div key={prop.id} className={`p-4 rounded-xl border ${isUnderperforming ? 'border-danger/30 bg-danger-bg/30' : 'border-success/30 bg-success-bg/30'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-primary">{(prop as any).name}</div>
                        <div className="text-xs text-secondary mt-0.5">
                          {isUnderperforming
                            ? '💡 Suggested: Marketing campaign, review pricing'
                            : '🌟 High performer — consider expanding capacity'}
                        </div>
                      </div>
                      <div className={`text-2xl font-black ${isUnderperforming ? 'text-danger' : 'text-success'}`}>{pRate}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
  );
}
