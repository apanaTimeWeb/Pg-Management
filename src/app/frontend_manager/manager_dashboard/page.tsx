import { redirect } from 'next/navigation';
import { MANAGER_DASHBOARD_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/manager_dashboard_overview_url_config';

export default function ManagerDashboardPage() {
  redirect(MANAGER_DASHBOARD_URL);
}
