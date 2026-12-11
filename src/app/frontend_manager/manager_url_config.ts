import { MANAGER_ENQUIRIES_URL } from '@/app/frontend_manager/manager_admissions/admissions_enquiries/config/manager_admissions_enquiries.url_config';
import { MANAGER_ADMISSIONS_APPLICATIONS_URL } from '@/app/frontend_manager/manager_admissions/admissions_applications/config/manager_admissions_applications.url_config';
import { MANAGER_DASHBOARD_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/config/manager_dashboard_overview.url_config';
import { MANAGER_DASHBOARD_REPORTS_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/config/manager_dashboard_reports.url_config';
import { MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/config/manager_dashboard_activity_history.url_config';

// RESPONSIBILITY: Centralized URL configuration for the Manager module.
export const MANAGER_URLS = {
  // Routes
  DASHBOARD: MANAGER_DASHBOARD_URL,
  ATTENDANCE: '/manager/attendance',
  BROADCASTS: '/manager/broadcasts',
  CHECK_IN: '/manager/check-in',
  COMPLAINTS: '/manager/complaints',
  DOCUMENTS: '/manager/documents',
  ENQUIRIES: MANAGER_ENQUIRIES_URL,
  ADMISSIONS: MANAGER_ADMISSIONS_APPLICATIONS_URL,
  EXPENSES: '/manager/expenses',
  FINANCE: '/manager/finance',
  FOOD: '/manager/food',
  GATE_LOGS: '/manager/gate-logs',
  INVENTORY: '/manager/inventory',
  ROOMS: '/manager/rooms',
  STUDENTS: '/manager/students',
  VISITORS: '/manager/visitors',
  LOGIN: '/manager/login',
  DAILY_OPS: '/manager/daily-operations',
  LEAVES: '/manager/leaves',
  HOUSEKEEPING: '/manager/housekeeping',
  REPORTS: MANAGER_DASHBOARD_REPORTS_URL,
  ACTIVITY_HISTORY: MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL,
  STAFF: '/manager/staff',
  SETTINGS: '/manager/settings',
  // API Routes (Prefixes)
  API_BASE: '/api/v1/manager',
};