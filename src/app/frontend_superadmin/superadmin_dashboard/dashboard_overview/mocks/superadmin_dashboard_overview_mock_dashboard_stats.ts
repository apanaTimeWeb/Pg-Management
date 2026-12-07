import { MOCK_REQUESTS } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/mocks/superadmin_dashboard_overview_mock_requests';
import { MOCK_AUDIT_LOGS } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/mocks/superadmin_dashboard_overview_mock_audit_logs';
// Existing dashboard-only demonstration snapshot; not a server DTO.
export const MOCK_DASHBOARD_STATS = {
  activeOwnersCount: 42,
  pendingRequestsCount: 8,
  activePropertiesCount: 156,
  totalStudentsCount: 3420,
  occupancyPercentage: 85,
  mrr: 1250000,               // field name matches SuperadminDashboardOverviewData.mrr
  openTicketsCount: 12,
  expiringPlansCount: 5,
  latestRequests: MOCK_REQUESTS,
  recentAuditLogs: MOCK_AUDIT_LOGS,
  ownersByPlan: [
    { plan: 'Basic', count: 20 },
    { plan: 'Premium', count: 15 },
    { plan: 'Enterprise', count: 7 },
  ],
  revenueByMonth: [
    { month: 'Oct', revenue: 950000 },
    { month: 'Nov', revenue: 1020000 },
    { month: 'Dec', revenue: 1100000 },
    { month: 'Jan', revenue: 1080000 },
    { month: 'Feb', revenue: 1150000 },
    { month: 'Mar', revenue: 1250000 },
  ],
};
