'use client';
import type { SuperadminDashboardOverviewData } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/types/superadmin_dashboard_overview.types';

// The former hook queried all browser-stored users, properties, payments, tickets and logs.
// No tenant-scoped, server-authorized aggregate contract exists. Retain the presentation
// shape for callers with explicit display input, but never read unrelated browser records.
export function useSuperadminDashboardOverviewData(snapshot?: SuperadminDashboardOverviewData) {
  return {
    data: snapshot ?? null,
    loading: false,
    error: snapshot ? null : 'Dashboard aggregates require a verified authorized service.',
  };
}
