'use client';
import { AdminDashboardOverviewEmptyState } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewEmptyState';

// Framework boundary deliberately does not render raw error messages or digests.
export default function AdminDashboardOverviewError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <AdminDashboardOverviewEmptyState state="error" onRetry={reset}/>;
}
