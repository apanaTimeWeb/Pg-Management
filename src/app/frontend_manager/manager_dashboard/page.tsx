import { redirect } from 'next/navigation';
import { MANAGER_DASHBOARD_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/config/manager_dashboard_overview.url_config';

export default function ManagerDashboardPage() {
  redirect(MANAGER_DASHBOARD_URL);
}
