'use client';

import { PieChart, DollarSign } from 'lucide-react';
import type { OwnerReportsBIMetrics, OwnerReportsBICharts } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';
import { OwnerReportsBusinessIntelligenceChart as ReactApexChart } from './OwnerReportsBusinessIntelligenceChart';

/** Existing expense chart, P&L and revenue trend, with original sign and formatting. */
export function OwnerReportsBusinessIntelligenceFinancial({ metrics, charts }: { metrics: OwnerReportsBIMetrics; charts: OwnerReportsBICharts }) {
  const { totalRevenue, totalExpenses, netProfit, profitMargin } = metrics;
  const { expenseDonutOptions, expenseDonutSeries, revenueMonthlyOptions, revenueSeries } = charts;
  return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2"><PieChart className="w-4 h-4 text-[#F5A623]" /> Expense Breakdown</h2>
            {typeof window !== 'undefined' && <ReactApexChart options={expenseDonutOptions} series={expenseDonutSeries} type="donut" height={260} />}
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-semibold text-primary flex items-center gap-2"><DollarSign className="w-4 h-4 text-success" /> P&L Statement</h2>
            {[
              { label: 'Total Revenue', value: totalRevenue, color: 'text-success', prefix: '+' },
              { label: 'Total Expenses', value: totalExpenses, color: 'text-danger', prefix: '-' },
              { label: 'Net Profit', value: netProfit, color: netProfit >= 0 ? 'text-success' : 'text-danger', prefix: '' },
            ].map(({ label, value, color, prefix }) => (
              <div key={label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <span className="text-secondary text-sm">{label}</span>
                <span className={`font-bold text-lg ${color}`}>{prefix}₹{Math.abs(value).toLocaleString('en-IN')}</span>
              </div>
            ))}
            <div className="bg-[rgba(45,125,154,0.1)] border border-[#2D7D9A]/30 rounded-xl p-4 mt-2">
              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-medium">Profit Margin</span>
                <span className={`text-2xl font-black ${profitMargin >= 0 ? 'text-success' : 'text-danger'}`}>{profitMargin}%</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-primary mb-4">Revenue Trend</h2>
            {typeof window !== 'undefined' && <ReactApexChart options={revenueMonthlyOptions} series={revenueSeries} type="area" height={220} />}
          </div>
        </div>
  );
}
