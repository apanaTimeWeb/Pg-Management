import type { AdminDashboardOverviewRequest, AdminDashboardOverviewTenantScope } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';

function all(scope: AdminDashboardOverviewTenantScope, environment: 'production' | 'test') {
  return ['admin_dashboard_overview', environment, scope.tenantId, scope.branchId, scope.userId] as const;
}
export const ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS = {
  all,
  overview: (request: AdminDashboardOverviewRequest, environment: 'production' | 'test') => [
    ...all(request.tenant, environment), 'overview', request.month, request.selection.kind,
    request.selection.kind === 'property' ? request.selection.propertyId : null,
  ] as const,
  blocked: ['admin_dashboard_overview', 'production', 'blocked'] as const,
};
