// RESPONSIBILITY: Renders the SuperadminDashboardOverviewAcquisitionChart component.
import React from 'react';

import { BarChart } from '@/components/ui/charts/BarChart';

import type { SuperadminDashboardOverviewAcquisitionChartProps } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/types/superadmin_dashboard_overview.types';

export const SuperadminDashboardOverviewAcquisitionChart: React.FC<SuperadminDashboardOverviewAcquisitionChartProps> = ({ data }) => {
  return (
    <div className="bg-card border border rounded-[var(--radius-lg,12px)] shadow-sm p-4 h-full">
      <h3 className="font-semibold text-primary mb-1">Student Acquisition</h3>
      <p className="text-xs text-secondary mb-6">Sample student acquisition data.</p>
      <div className="h-[280px]">
        <BarChart 
          data={data} 
          xAxisKey="month" 
          dataKey="students" 
          color="var(--primary)" 
          height={280} 
        />
      </div>
    </div>
  );
};
