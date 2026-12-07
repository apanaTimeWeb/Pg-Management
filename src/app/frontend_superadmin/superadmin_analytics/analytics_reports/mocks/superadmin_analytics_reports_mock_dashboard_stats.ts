import { MOCK_REQUESTS } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/mocks/superadmin_analytics_reports_mock_requests';
import { MOCK_AUDIT_LOGS } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/mocks/superadmin_analytics_reports_mock_audit_logs';
import type { SuperadminAnalyticsReportsStats } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/types/superadmin_analytics_reports.types';

// Existing local analytics snapshot; not a live response.
export const MOCK_DASHBOARD_STATS = {
  activeOwnersCount: 42,
  pendingRequestsCount: 8,
  activePropertiesCount: 156,
  totalStudentsCount: 3420,
  occupancyPercentage: 85,
  mrr: 1250000,               // field name matches SuperAdminDashboardData.mrr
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
} satisfies SuperadminAnalyticsReportsStats & {revenueByMonth: {month:string;revenue:number}[]};
