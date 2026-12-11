import { MANAGER_AUTH_LOGIN_ROUTES } from '@/app/frontend_manager/manager_auth/auth_login/config/manager_auth_login.url_config';
import { MANAGER_PROFILE_ACCOUNT_ROUTES } from '@/app/frontend_manager/manager_profile/profile_account/config/manager_profile_account.url_config';
import { MANAGER_SETTINGS_CONFIGURATION_ROUTES } from '@/app/frontend_manager/manager_settings/settings_configuration/config/manager_settings_configuration.url_config';
import { MANAGER_BROADCASTS_ANNOUNCEMENTS_ROUTES } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/config/manager_broadcasts_announcements.url_config';
import { MANAGER_NOTIFICATIONS_INBOX_ROUTES } from '@/app/frontend_manager/manager_notifications/notifications_inbox/config/manager_notifications_inbox.url_config';
import { MANAGER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_manager/manager_staff/staff_directory/config/manager_staff_directory.url_config';
import { MANAGER_INVENTORY_ITEMS_ROUTES } from '@/app/frontend_manager/manager_inventory/inventory_items/config/manager_inventory_items.url_config';
import { MANAGER_FOOD_EXECUTION_ROUTES } from '@/app/frontend_manager/manager_food/food_execution/config/manager_food_execution.url_config';
import { MANAGER_VISITORS_REGISTER_ROUTES } from '@/app/frontend_manager/manager_visitors/visitors_register/config/manager_visitors_register.url_config';
import { MANAGER_GATE_LOGS_REGISTER_ROUTES } from '@/app/frontend_manager/manager_gate_logs/gate_logs_register/config/manager_gate_logs_register.url_config';
import { MANAGER_DAILY_OPERATIONS_CHECKLIST_ROUTES } from '@/app/frontend_manager/manager_daily_operations/daily_operations_checklist/config/manager_daily_operations_checklist.url_config';
import { MANAGER_HOUSEKEEPING_TASKS_ROUTES } from '@/app/frontend_manager/manager_housekeeping/housekeeping_tasks/config/manager_housekeeping_tasks.url_config';
import { MANAGER_MAINTENANCE_REPAIRS_ROUTES } from '@/app/frontend_manager/manager_maintenance/maintenance_repairs/config/manager_maintenance_repairs.url_config';
import { MANAGER_COMPLAINTS_CASES_ROUTES } from '@/app/frontend_manager/manager_complaints/complaints_cases/config/manager_complaints_cases.url_config';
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