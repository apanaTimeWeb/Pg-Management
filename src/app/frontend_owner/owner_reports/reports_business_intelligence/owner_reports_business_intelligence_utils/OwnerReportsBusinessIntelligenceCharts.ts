import type { OwnerReportsBIData, OwnerReportsBIMetrics } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Original chart options and series. Monthly history is synthetic scaling; preserve category labels/order and no-data fallback. */
export function buildOwnerReportsBICharts({ expenses, complaints }: OwnerReportsBIData, { occupancyRate, totalRevenue, totalExpenses }: OwnerReportsBIMetrics) {
  const occupancyGaugeOptions: any = {
    chart: { type: 'radialBar', background: 'transparent' },
    plotOptions: { radialBar: { hollow: { size: '65%' }, dataLabels: { name: { show: true, color: '#94A3B8', fontSize: '14px' }, value: { show: true, fontSize: '28px', fontWeight: 800, color: '#FFFFFF', formatter: (v: number) => `${v}%` }, total: { show: true, label: 'Occupancy', color: '#94A3B8', fontSize: '13px', formatter: () => `${occupancyRate}%` } } } },
    colors: ['#2D7D9A'],
    stroke: { lineCap: 'round' },
    theme: { mode: 'dark' },
    labels: ['Occupancy Rate'],
  };

  const revenueMonthlyOptions: any = {
    chart: { type: 'area', height: 250, toolbar: { show: false }, background: 'transparent' },
    colors: ['#27AE60', '#E74C3C'],
    stroke: { curve: 'smooth', width: 2 },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.0 } },
    dataLabels: { enabled: false },
    xaxis: { categories: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'], labels: { style: { colors: '#94A3B8' } }, axisBorder: { show: false } },
    yaxis: { labels: { style: { colors: '#94A3B8' }, formatter: (v: number) => `₹${(v / 1000).toFixed(0)}K` } },
    grid: { borderColor: 'rgba(255,255,255,0.05)' },
    theme: { mode: 'dark' },
    legend: { labels: { colors: '#94A3B8' } },
    tooltip: { theme: 'dark', y: { formatter: (v: number) => `₹${v.toLocaleString('en-IN')}` } },
  };
  const revenueMonthlyBase = [totalRevenue * 0.6, totalRevenue * 0.7, totalRevenue * 0.8, totalRevenue * 0.85, totalRevenue * 0.92, totalRevenue];
  const expensesMonthlyBase = [totalExpenses * 0.65, totalExpenses * 0.7, totalExpenses * 0.75, totalExpenses * 0.8, totalExpenses * 0.9, totalExpenses];
  const revenueSeries = [{ name: 'Revenue', data: revenueMonthlyBase }, { name: 'Expenses', data: expensesMonthlyBase }];

  const expenseDonutOptions: any = {
    chart: { type: 'donut', background: 'transparent' },
    labels: expenses.length > 0 ? [...new Set(expenses.map((e: any) => e.category.replace('_', ' ').toUpperCase()))] : ['No Data'],
    colors: ['#2D7D9A', '#F5A623', '#27AE60', '#E74C3C', '#9B59B6', '#1ABC9C'],
    theme: { mode: 'dark' },
    plotOptions: { pie: { donut: { size: '70%', labels: { show: true, total: { show: true, label: 'Total Exp.', color: '#94A3B8', fontSize: '12px', formatter: () => `₹${(totalExpenses / 1000).toFixed(0)}K` } } } } },
    stroke: { show: false },
    legend: { position: 'bottom', labels: { colors: '#94A3B8' } },
    dataLabels: { enabled: false },
    tooltip: { theme: 'dark', y: { formatter: (v: number) => `₹${v.toLocaleString('en-IN')}` } },
  };
  const expenseByCategory = expenses.reduce((acc: any, e: any) => { acc[e.category] = (acc[e.category] || 0) + e.amount; return acc; }, {});
  const expenseDonutSeries = Object.values(expenseByCategory).length > 0 ? Object.values(expenseByCategory) as number[] : [1];

  const complaintBarOptions: any = {
    chart: { type: 'bar', toolbar: { show: false }, background: 'transparent' },
    colors: ['#2D7D9A'],
    plotOptions: { bar: { borderRadius: 4, columnWidth: '55%' } },
    dataLabels: { enabled: false },
    xaxis: { categories: ['Maintenance', 'Utilities', 'Food', 'Security', 'Other'], labels: { style: { colors: '#94A3B8' } } },
    yaxis: { labels: { style: { colors: '#94A3B8' } } },
    grid: { borderColor: 'rgba(255,255,255,0.05)' },
    theme: { mode: 'dark' },
    tooltip: { theme: 'dark' },
  };
  const complaintBarSeries = [{
    name: 'Complaints',
    data: ['maintenance', 'utilities', 'food', 'security', 'other'].map(cat => complaints.filter(c => c.category === cat).length)
  }];
  return { occupancyGaugeOptions, revenueMonthlyOptions, revenueSeries, expenseDonutOptions, expenseDonutSeries, complaintBarOptions, complaintBarSeries };
}
