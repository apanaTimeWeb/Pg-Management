'use client';

import dynamic from 'next/dynamic';
import { BarChart3, Zap } from 'lucide-react';
import type { ApexOptions } from 'apexcharts';
import type { OwnerComplaintsTicketsOversightMetrics, OwnerComplaintsTicketsOversightCategory } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function OwnerComplaintsTicketsOversightCharts({ total, resolved, pending, inProgress, categoryData }: OwnerComplaintsTicketsOversightMetrics & { categoryData: OwnerComplaintsTicketsOversightCategory[] }) {
  const barOptions: ApexOptions = {
    chart: { type: 'bar', toolbar: { show: false }, background: 'transparent' },
    plotOptions: { bar: { horizontal: true, borderRadius: 4, barHeight: '60%' } },
    colors: ['#2D7D9A'],
    dataLabels: { enabled: true, formatter: (val: number) => val, style: { colors: ['#fff'], fontSize: '12px' } },
    xaxis: { categories: categoryData.map(d => d.name), labels: { style: { colors: '#94A3B8' } } },
    yaxis: { labels: { style: { colors: '#94A3B8' } } },
    grid: { borderColor: 'rgba(255,255,255,0.05)' },
    theme: { mode: 'dark' },
    tooltip: { theme: 'dark' },
  };

  const barSeries = [{ name: 'Complaints', data: categoryData.map(d => d.count) }];

  const donutOptions: ApexOptions = {
    chart: { type: 'donut', background: 'transparent' },
    labels: ['Open', 'In Progress', 'Resolved'],
    colors: ['#EF4444', '#F59E0B', '#22C55E'],
    theme: { mode: 'dark' },
    plotOptions: { pie: { donut: { size: '70%', labels: { show: true, total: { show: true, label: 'Total', color: '#94A3B8', fontSize: '13px', formatter: () => String(total) } } } } },
    stroke: { show: false },
    legend: { position: 'bottom', labels: { colors: '#94A3B8' } },
    dataLabels: { enabled: false },
    tooltip: { theme: 'dark' },
  };
  const donutSeries = [pending, inProgress, resolved];
  return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-base font-semibold text-primary mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#2D7D9A]" /> By Category
          </h2>
          {categoryData.length > 0 ? (
            <div className="h-[220px]">
              {typeof window !== 'undefined' && (
                <ReactApexChart options={barOptions} series={barSeries} type="bar" height={220} />
              )}
            </div>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-secondary text-sm">No complaints data</div>
          )}
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-base font-semibold text-primary mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-warning" /> Status Breakdown
          </h2>
          {total > 0 ? (
            <div className="h-[220px]">
              {typeof window !== 'undefined' && (
                <ReactApexChart options={donutOptions} series={donutSeries} type="donut" height={220} />
              )}
            </div>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-secondary text-sm">No complaints data</div>
          )}
        </div>
      </div>
  );
}
