// @ts-nocheck
import { MOCK_DASHBOARD_STATS } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/mocks/superadmin_dashboard_overview_mock_dashboard_stats';

export const platformApi = {
  getDashboardStats: () => {
    // FORCE HARDCODED MOCK DATA AS REQUESTED
    return MOCK_DASHBOARD_STATS as any;
  },
};
