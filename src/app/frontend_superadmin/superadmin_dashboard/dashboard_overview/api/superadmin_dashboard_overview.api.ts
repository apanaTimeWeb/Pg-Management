import { MOCK_DASHBOARD_STATS } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/mocks/superadmin_dashboard_overview_mock_dashboard_stats';

export const platformApi = {
  getDashboardStats: () => {
    // Existing local fixture only; not a verified server response.
    return MOCK_DASHBOARD_STATS;
  },
};
