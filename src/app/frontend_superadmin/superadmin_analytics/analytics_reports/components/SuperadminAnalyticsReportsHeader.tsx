// RESPONSIBILITY: Renders the SuperadminAnalyticsReportsHeader component.
import React from 'react';

import type { SuperadminAnalyticsReportsHeaderProps } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/types/superadmin_analytics_reports.types';

export const SuperadminAnalyticsReportsHeader: React.FC<SuperadminAnalyticsReportsHeaderProps> = () => {
  return (
    <div>
      <h1 className="text-[22px] font-bold text-text-primary">Platform Analytics</h1>
      <p className="text-text-secondary text-sm">Demonstration aggregate network performance.</p>
    </div>
  );
};
