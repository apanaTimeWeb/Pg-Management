import type { ReactNode } from 'react';

export interface ManagerDashboardActivityHistoryLog {
  id: string;
  dateTime: string;
  action: string;
  module: string;
  moduleIcon: ReactNode;
  target: string;
  status: 'Success' | 'Failed';
  details: string;
}
