import { MANAGER_AUTH_LOGIN_ROUTES } from '@/app/frontend_manager/manager_auth/auth_login/manager_auth_login_url_config';
import { MANAGER_PROFILE_ACCOUNT_ROUTES } from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_url_config';
import { MANAGER_SETTINGS_CONFIGURATION_ROUTES } from '@/app/frontend_manager/manager_settings/settings_configuration/manager_settings_configuration_url_config';
import { MANAGER_BROADCASTS_ANNOUNCEMENTS_ROUTES } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_url_config';
import { MANAGER_NOTIFICATIONS_INBOX_ROUTES } from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_url_config';
import { MANAGER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_url_config';
import { MANAGER_INVENTORY_ITEMS_ROUTES } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_url_config';
import { MANAGER_FOOD_EXECUTION_ROUTES } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_url_config';
import { MANAGER_VISITORS_REGISTER_ROUTES } from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_url_config';
import { MANAGER_GATE_LOGS_REGISTER_ROUTES } from '@/app/frontend_manager/manager_gate_logs/gate_logs_register/manager_gate_logs_register_url_config';
import { MANAGER_DAILY_OPERATIONS_CHECKLIST_ROUTES } from '@/app/frontend_manager/manager_daily_operations/daily_operations_checklist/manager_daily_operations_checklist_url_config';
import { MANAGER_HOUSEKEEPING_TASKS_ROUTES } from '@/app/frontend_manager/manager_housekeeping/housekeeping_tasks/manager_housekeeping_tasks_url_config';
import { MANAGER_MAINTENANCE_REPAIRS_ROUTES } from '@/app/frontend_manager/manager_maintenance/maintenance_repairs/manager_maintenance_repairs_url_config';
import { MANAGER_COMPLAINTS_CASES_ROUTES } from '@/app/frontend_manager/manager_complaints/complaints_cases/manager_complaints_cases_url_config';
import { MANAGER_FINANCE_FEES_ROUTES } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_url_config';
import { MANAGER_FINANCE_EXPENSES_ROUTES } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_url_config';
import { MANAGER_ROOMS_MANAGEMENT_ROUTES } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_url_config';
import { MANAGER_STUDENTS_DIRECTORY_ROUTES } from '@/app/frontend_manager/manager_students/students_directory/manager_students_directory_url_config';
import { MANAGER_STUDENTS_CHECK_IN_ROUTES } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_url_config';
import { MANAGER_STUDENTS_ATTENDANCE_ROUTES } from '@/app/frontend_manager/manager_students/students_attendance/manager_students_attendance_url_config';
import { MANAGER_STUDENTS_LEAVES_ROUTES } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_url_config';
import { MANAGER_STUDENTS_DOCUMENTS_ROUTES } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_url_config';
import { MANAGER_ENQUIRIES_URL } from '@/app/frontend_manager/manager_admissions/admissions_enquiries/manager_admissions_enquiries_url_config';
import { MANAGER_ADMISSIONS_APPLICATIONS_URL } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_url_config';
import { MANAGER_DASHBOARD_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/manager_dashboard_overview_url_config';
import { MANAGER_DASHBOARD_REPORTS_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/manager_dashboard_reports_url_config';
import { MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_url_config';

// RESPONSIBILITY: Centralized URL configuration for the Manager module.
export const MANAGER_URLS = {
  // Routes
  DASHBOARD: MANAGER_DASHBOARD_URL,
  ATTENDANCE: MANAGER_STUDENTS_ATTENDANCE_ROUTES.page,
  BROADCASTS: MANAGER_BROADCASTS_ANNOUNCEMENTS_ROUTES.page,
  NOTIFICATIONS: MANAGER_NOTIFICATIONS_INBOX_ROUTES.page,
  CHECK_IN: MANAGER_STUDENTS_CHECK_IN_ROUTES.page,
  COMPLAINTS: MANAGER_COMPLAINTS_CASES_ROUTES.page,
  DOCUMENTS: MANAGER_STUDENTS_DOCUMENTS_ROUTES.page,
  ENQUIRIES: MANAGER_ENQUIRIES_URL,
  ADMISSIONS: MANAGER_ADMISSIONS_APPLICATIONS_URL,
  EXPENSES: MANAGER_FINANCE_EXPENSES_ROUTES.page,
  FINANCE: MANAGER_FINANCE_FEES_ROUTES.page,
  FOOD: MANAGER_FOOD_EXECUTION_ROUTES.page,
  GATE_LOGS: MANAGER_GATE_LOGS_REGISTER_ROUTES.page,
  INVENTORY: MANAGER_INVENTORY_ITEMS_ROUTES.page,
  ROOMS: MANAGER_ROOMS_MANAGEMENT_ROUTES.page,
  STUDENTS: MANAGER_STUDENTS_DIRECTORY_ROUTES.page,
  VISITORS: MANAGER_VISITORS_REGISTER_ROUTES.page,
  LOGIN: MANAGER_AUTH_LOGIN_ROUTES.legacy,
  DAILY_OPS: MANAGER_DAILY_OPERATIONS_CHECKLIST_ROUTES.page,
  LEAVES: MANAGER_STUDENTS_LEAVES_ROUTES.page,
  MAINTENANCE: MANAGER_MAINTENANCE_REPAIRS_ROUTES.page,
  HOUSEKEEPING: MANAGER_HOUSEKEEPING_TASKS_ROUTES.page,
  REPORTS: MANAGER_DASHBOARD_REPORTS_URL,
  ACTIVITY_HISTORY: MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL,
  STAFF: MANAGER_STAFF_DIRECTORY_ROUTES.page,
  PROFILE: MANAGER_PROFILE_ACCOUNT_ROUTES.page,
  SETTINGS: MANAGER_SETTINGS_CONFIGURATION_ROUTES.page,
  // API Routes (Prefixes)
  API_BASE: '/api/v1/manager',
};