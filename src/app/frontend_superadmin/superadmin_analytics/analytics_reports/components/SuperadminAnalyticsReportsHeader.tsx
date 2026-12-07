// @ts-nocheck
// RESPONSIBILITY: Renders the SuperadminAnalyticsReportsHeader component.
import React from 'react';

import type { SuperadminAnalyticsReportsHeaderProps } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/types/SuperadminAnalyticsReports.types';

export const SuperadminAnalyticsReportsHeader: React.FC<SuperadminAnalyticsReportsHeaderProps> = () => {
  return (
    <div>
      <h1 className="text-[22px] font-bold text-primary">Platform Analytics</h1>
      <p className="text-secondary text-sm">Real-time aggregate network performance.</p>
    </div>
  );
};
