'use client';
import { skipToken, useQuery } from '@tanstack/react-query';
import { ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/api/admin_dashboard_overview.query_keys';
import type { AdminDashboardOverviewRequest, AdminDashboardOverviewSnapshot } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';

/** Until trusted host auth and server read contract are verified, expose no cached business data. */
export function useAdminDashboardOverviewData(request: AdminDashboardOverviewRequest | null) {
  useQuery<AdminDashboardOverviewSnapshot | null>({
    queryKey: request ? ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS.overview(request, 'production') : ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS.blocked,
    queryFn: skipToken, enabled: false, retry: false,
  });
  return { status: 'blocked', reason: 'CONTRACT_MISSING', data: undefined, isPending: false } as const;
}
