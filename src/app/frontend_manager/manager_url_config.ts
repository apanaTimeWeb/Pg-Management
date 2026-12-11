import { MANAGER_FINANCE_FEES_ROUTES } from '@/app/frontend_manager/manager_finance/finance_fees/config/manager_finance_fees.url_config';
import { MANAGER_FINANCE_EXPENSES_ROUTES } from '@/app/frontend_manager/manager_finance/finance_expenses/config/manager_finance_expenses.url_config';
import { MANAGER_ROOMS_MANAGEMENT_ROUTES } from '@/app/frontend_manager/manager_rooms/rooms_management/config/manager_rooms_management.url_config';
import { MANAGER_STUDENTS_DIRECTORY_ROUTES } from '@/app/frontend_manager/manager_students/students_directory/config/manager_students_directory.url_config';
import { MANAGER_STUDENTS_CHECK_IN_ROUTES } from '@/app/frontend_manager/manager_students/students_check_in/config/manager_students_check_in.url_config';
import { MANAGER_STUDENTS_ATTENDANCE_ROUTES } from '@/app/frontend_manager/manager_students/students_attendance/config/manager_students_attendance.url_config';
import { MANAGER_STUDENTS_LEAVES_ROUTES } from '@/app/frontend_manager/manager_students/students_leaves/config/manager_students_leaves.url_config';
import { MANAGER_STUDENTS_DOCUMENTS_ROUTES } from '@/app/frontend_manager/manager_students/students_documents/config/manager_students_documents.url_config';
import { MANAGER_ENQUIRIES_URL } from '@/app/frontend_manager/manager_admissions/admissions_enquiries/config/manager_admissions_enquiries.url_config';
import { MANAGER_ADMISSIONS_APPLICATIONS_URL } from '@/app/frontend_manager/manager_admissions/admissions_applications/config/manager_admissions_applications.url_config';
import { MANAGER_DASHBOARD_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/config/manager_dashboard_overview.url_config';
import { MANAGER_DASHBOARD_REPORTS_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/config/manager_dashboard_reports.url_config';
import { MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/config/manager_dashboard_activity_history.url_config';

// RESPONSIBILITY: Centralized URL configuration for the Manager module.
export const MANAGER_URLS = {
  // Routes
  DASHBOARD: MANAGER_DASHBOARD_URL,
  ATTENDANCE: MANAGER_STUDENTS_ATTENDANCE_ROUTES.page,
  BROADCASTS: '/manager/broadcasts',
  CHECK_IN: MANAGER_STUDENTS_CHECK_IN_ROUTES.page,
  COMPLAINTS: '/manager/complaints',
  DOCUMENTS: MANAGER_STUDENTS_DOCUMENTS_ROUTES.page,
  ENQUIRIES: MANAGER_ENQUIRIES_URL,
  ADMISSIONS: MANAGER_ADMISSIONS_APPLICATIONS_URL,
  EXPENSES: MANAGER_FINANCE_EXPENSES_ROUTES.page,
  FINANCE: MANAGER_FINANCE_FEES_ROUTES.page,
  FOOD: '/manager/food',
  GATE_LOGS: '/manager/gate-logs',
  INVENTORY: '/manager/inventory',
  ROOMS: MANAGER_ROOMS_MANAGEMENT_ROUTES.page,
  STUDENTS: MANAGER_STUDENTS_DIRECTORY_ROUTES.page,
  VISITORS: '/manager/visitors',
  LOGIN: '/manager/login',
  DAILY_OPS: '/manager/daily-operations',
  LEAVES: MANAGER_STUDENTS_LEAVES_ROUTES.page,
  HOUSEKEEPING: '/manager/housekeeping',
  REPORTS: MANAGER_DASHBOARD_REPORTS_URL,
  ACTIVITY_HISTORY: MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL,
  STAFF: '/manager/staff',
  SETTINGS: '/manager/settings',
  // API Routes (Prefixes)
  API_BASE: '/api/v1/manager',
};