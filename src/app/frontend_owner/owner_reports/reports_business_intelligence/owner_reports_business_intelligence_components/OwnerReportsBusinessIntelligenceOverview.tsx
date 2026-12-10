'use client';

import { Activity } from 'lucide-react';
import type { OwnerReportsBIData, OwnerReportsBIMetrics, OwnerReportsBICharts } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';
import { OwnerReportsBusinessIntelligenceChart as ReactApexChart } from './OwnerReportsBusinessIntelligenceChart';

/** Original occupancy gauge, scaled revenue trend and property-wise table; table still iterates all context properties. */
export function OwnerReportsBusinessIntelligenceOverview({ data, metrics, charts }: { data: OwnerReportsBIData; metrics: OwnerReportsBIMetrics; charts: OwnerReportsBICharts }) {
  const { properties, beds, invoices, complaints, staff } = data;
  const { totalBeds, occupiedBeds, occupancyRate } = metrics;
  const { occupancyGaugeOptions, revenueMonthlyOptions, revenueSeries } = charts;
  return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-card border border-border rounded-2xl p-6 flex flex-col items-center justify-center">
            <h2 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">Occupancy Gauge</h2>
            {typeof window !== 'undefined' && (
              <ReactApexChart options={occupancyGaugeOptions} series={[occupancyRate]} type="radialBar" height={260} width="100%" />
            )}
            <div className="grid grid-cols-2 gap-4 w-full mt-2">
              <div className="text-center"><div className="text-lg font-bold text-primary">{occupiedBeds}</div><div className="text-xs text-secondary">Occupied</div></div>
              <div className="text-center"><div className="text-lg font-bold text-secondary">{totalBeds - occupiedBeds}</div><div className="text-xs text-secondary">Vacant</div></div>
            </div>
          </div>
          <div className="lg:col-span-8 bg-card border border-border rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-success" /> Revenue vs Expenses (Monthly Trend)
            </h2>
            {typeof window !== 'undefined' && (
              <ReactApexChart options={revenueMonthlyOptions} series={revenueSeries} type="area" height={240} />
            )}
          </div>
          {/* Property-wise summary */}
          <div className="lg:col-span-12 bg-card border border-border rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-border"><h2 className="text-base font-bold text-primary">Property-wise Summary</h2></div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-page border-b border-border">{['Property', 'Beds', 'Occupied', 'Occupancy', 'Revenue', 'Complaints', 'Staff'].map(h => <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-secondary uppercase tracking-wider">{h}</th>)}</tr></thead>
                <tbody>
                  {properties.map(prop => {
                    const pBeds = beds.filter(b => b.propertyId === prop.id);
                    const pOccupied = pBeds.filter(b => b.status === 'Occupied');
                    const pRate = pBeds.length > 0 ? Math.round((pOccupied.length / pBeds.length) * 100) : 0;
                    const pRev = invoices.filter(i => i.propertyId === prop.id && i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
                    const pComplaints = complaints.filter(c => c.propertyId === prop.id).length;
                    const pStaff = staff.filter(s => s.propertyId === prop.id).length;
                    return (
                      <tr key={prop.id} className="border-b border-border hover:bg-page/50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-primary">{(prop as any).name}</td>
                        <td className="px-4 py-3 text-primary">{pBeds.length}</td>
                        <td className="px-4 py-3 text-primary">{pOccupied.length}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-input rounded-full h-1.5 w-20">
                              <div className="h-1.5 rounded-full bg-[#2D7D9A]" style={{ width: `${pRate}%` }} />
                            </div>
                            <span className={`text-xs font-bold ${pRate >= 80 ? 'text-success' : pRate >= 60 ? 'text-warning' : 'text-danger'}`}>{pRate}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-semibold text-success">₹{(pRev / 1000).toFixed(0)}K</td>
                        <td className="px-4 py-3 text-primary">{pComplaints}</td>
                        <td className="px-4 py-3 text-primary">{pStaff}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
  );
}
