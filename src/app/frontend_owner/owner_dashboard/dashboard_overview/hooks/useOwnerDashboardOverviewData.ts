'use client';

import { useState, useEffect } from 'react';
import type { ApexOptions } from 'apexcharts';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { dashboardApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerDashboard';
import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';

/** PF-EX-001: retains the existing local-data service until its consumers can move atomically.
 * Client identity checks here are UX containment, not trusted authorization.
 */
export function useOwnerDashboardOverviewData() {
  const user = typeof window !== 'undefined' ? getSession() : null;
  const { properties, loading: propsLoading } = useOwnerPropertyContext();
  const [filterPropId, setFilterPropId] = useState<string>('all');
  const first = properties[0]?.id;
  const selected = properties.some(p => p.id === filterPropId) ? filterPropId : first;
  useEffect(() => {
    if (selected && selected !== filterPropId) setFilterPropId(selected);
  }, [selected, filterPropId]);

  if (propsLoading) return { status: 'loading' } as const;
  if (user?.role !== 'owner' || !user.id) return { status: 'unavailable' } as const;
  if (!selected) return { status: 'empty' } as const;
  const globalMetrics = dashboardApi.getOwnerMetrics(user.id, 'all');
  const propMetrics = dashboardApi.getOwnerMetrics(user.id, selected);

  // --- CHART CONFIGURATIONS ---
  const incomeTrendOptions: unknown = {
    chart: { type: 'area', height: 320, toolbar: { show: false }, background: 'transparent' },
    colors: ['#10B981', '#EF4444'], // Success green for collected, Danger red for pending
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 3 },
    xaxis: { 
      categories: propMetrics.collectionVsPending.map((d) => d.month),
      labels: { style: { colors: '#94A3B8' } },
      axisBorder: { show: false },
      axisTicks: { show: false }
    },
    yaxis: {
      labels: {
        style: { colors: '#94A3B8' },
        formatter: (val: number) => `₹${val.toLocaleString()}`
      }
    },
    grid: { borderColor: 'rgba(255,255,255,0.05)', strokeDashArray: 4 },
    theme: { mode: 'dark' },
    legend: { position: 'top', horizontalAlign: 'right', labels: { colors: '#94A3B8' } },
    tooltip: { theme: 'dark', y: { formatter: (val: number) => `₹${val.toLocaleString()}` } },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.0, stops: [0, 90, 100] } }
  };
  
  const incomeTrendSeries = [
    { name: 'Collected', data: propMetrics.collectionVsPending.map((d) => d.collected) },
    { name: 'Pending', data: propMetrics.collectionVsPending.map((d) => d.pending) }
  ];

  const expenseBreakdownOptions: unknown = {
    chart: { type: 'donut', background: 'transparent' },
    labels: globalMetrics.expenseBreakdown.map((e) => e.category.replace('_', ' ').toUpperCase()),
    colors: ['#F59E0B', '#3B82F6', '#8B5CF6', '#EC4899', '#6366F1'],
    theme: { mode: 'dark' },
    plotOptions: {
      pie: {
        donut: { size: '75%', labels: { show: true, name: { color: '#94A3B8', fontSize: '12px' }, value: { color: '#F0F0FF', fontSize: '24px', fontWeight: 800, formatter: (val: number) => `₹${val.toLocaleString()}` } } }
      }
    },
    stroke: { show: false },
    legend: { position: 'right', labels: { colors: '#94A3B8' }, markers: { radius: 12 } },
    dataLabels: { enabled: false },
    tooltip: { y: { formatter: (val: number) => `₹${val.toLocaleString()}` } }
  };

  const expenseBreakdownSeries = globalMetrics.expenseBreakdown.map((e) => e.amount);

  const profitMargin = globalMetrics.thisMonthCollection > 0 
    ? Math.round((globalMetrics.netProfit / globalMetrics.thisMonthCollection) * 100) 
    : 0;

  return {
    status: 'ready', properties, filterPropId: selected, setFilterPropId,
    globalMetrics, propMetrics, profitMargin, incomeTrendSeries, expenseBreakdownSeries,
    incomeTrendOptions: incomeTrendOptions as ApexOptions,
    expenseBreakdownOptions: expenseBreakdownOptions as ApexOptions,
  } as const;
}
