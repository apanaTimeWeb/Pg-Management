import { MANAGER_PROFILE_ACCOUNT_ROUTES } from '@/app/frontend_manager/manager_profile/profile_account/config/manager_profile_account.url_config';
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
import { MANAGER_ADMISSIONS_APPLICATIONS_URL, MANAGER_ADMISSIONS_STAGES } from '@/app/frontend_manager/manager_admissions/admissions_applications/config/manager_admissions_applications.url_config';
import { MANAGER_DASHBOARD_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/config/manager_dashboard_overview.url_config';
import { MANAGER_DASHBOARD_REPORTS_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/config/manager_dashboard_reports.url_config';
import { MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/config/manager_dashboard_activity_history.url_config';

import { 
  LayoutDashboard, Users, UserPlus, BedDouble, LogIn, 
  Clock, IndianRupee, CalendarOff, UserCheck, AlertCircle, 
  Wrench, Utensils, Archive, FileText, Radio, 
  ClipboardCheck, Bell, ShieldAlert,
  ChevronDown, ChevronRight
} from 'lucide-react';

export const MENU_ITEMS = [
  { key: 'dashboard', icon: LayoutDashboard, href: '/frontend_manager/manager_dashboard', label: 'Dashboard & Analytics', subItems: [
    { label: 'Overview', href: MANAGER_DASHBOARD_URL },
    { label: 'Reports', href: MANAGER_DASHBOARD_REPORTS_URL },
    { label: 'Activity History', href: MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL },
  ] },
  {
    key: 'students', icon: Users, href: '/frontend_manager/manager_students', label: 'Students',
    subItems: [
      { label: 'All Students', href: MANAGER_STUDENTS_DIRECTORY_ROUTES.page },
      { label: 'Active Students', href: MANAGER_STUDENTS_DIRECTORY_ROUTES.page + '?status=active' },
      { label: 'Notice Period', href: MANAGER_STUDENTS_DIRECTORY_ROUTES.page + '?status=notice' },
      { label: 'Students On Leave', href: MANAGER_STUDENTS_DIRECTORY_ROUTES.page + '?status=leave' },
      { label: 'Checked Out', href: MANAGER_STUDENTS_DIRECTORY_ROUTES.page + '?status=checkedout' },
      { label: 'Check-in', href: MANAGER_STUDENTS_CHECK_IN_ROUTES.page },
      { label: 'Check-out', href: MANAGER_STUDENTS_CHECK_IN_ROUTES.page + '?mode=checkout' },
      { label: 'Transfers', href: MANAGER_STUDENTS_CHECK_IN_ROUTES.page + '?mode=transfers' },
      { label: 'Movement History', href: MANAGER_STUDENTS_CHECK_IN_ROUTES.page + '?mode=history' },
      { label: 'Student Attendance', href: MANAGER_STUDENTS_ATTENDANCE_ROUTES.page },
      { label: 'Staff Attendance', href: MANAGER_STUDENTS_ATTENDANCE_ROUTES.page + '?type=staff' },
      { label: 'Attendance Reports', href: MANAGER_STUDENTS_ATTENDANCE_ROUTES.page + '?view=reports' },
      { label: 'Pending Leave Requests', href: MANAGER_STUDENTS_LEAVES_ROUTES.page + '?status=pending' },
      { label: 'Approved Leave', href: MANAGER_STUDENTS_LEAVES_ROUTES.page + '?status=approved' },
      { label: 'Active Outing', href: MANAGER_STUDENTS_LEAVES_ROUTES.page + '?status=active' },
      { label: 'Leave History', href: MANAGER_STUDENTS_LEAVES_ROUTES.page + '?status=history' },
      { label: 'Documents', href: MANAGER_STUDENTS_DOCUMENTS_ROUTES.page },
    ]
  },
  { 
    key: 'admissions', icon: UserPlus, href: '/frontend_manager/manager_admissions', label: 'Admissions',
    subItems: [
      { label: 'Enquiries', href: MANAGER_ENQUIRIES_URL },
      { label: 'Applications', href: MANAGER_ADMISSIONS_APPLICATIONS_URL },
      ...MANAGER_ADMISSIONS_STAGES.map(stage => ({ label: stage.label === 'Applications' ? 'Application Stage' : stage.label, href: `${MANAGER_ADMISSIONS_APPLICATIONS_URL}?tab=${stage.tab}` }))
    ]
  },
  { 
    key: 'rooms', icon: BedDouble, href: MANAGER_ROOMS_MANAGEMENT_ROUTES.domain, label: 'Rooms & Beds',
    subItems: [
      { label: 'Rooms', href: MANAGER_ROOMS_MANAGEMENT_ROUTES.page },
      { label: 'Beds', href: MANAGER_ROOMS_MANAGEMENT_ROUTES.page + '?view=beds' },
      { label: 'Occupancy', href: MANAGER_ROOMS_MANAGEMENT_ROUTES.page + '?view=occupancy' },
      { label: 'Available Beds', href: MANAGER_ROOMS_MANAGEMENT_ROUTES.page + '?view=available' },
      { label: 'Maintenance Beds', href: MANAGER_ROOMS_MANAGEMENT_ROUTES.page + '?view=maintenance' }
    ]
  },
  { 
    key: 'finance', icon: IndianRupee, href: MANAGER_FINANCE_FEES_ROUTES.domain, label: 'Finance',
    subItems: [
      { label: 'Fees & Dues', href: MANAGER_FINANCE_FEES_ROUTES.page },
      { label: "Today's Collection", href: MANAGER_FINANCE_FEES_ROUTES.page + '?view=today' },
      { label: 'Pending Dues', href: MANAGER_FINANCE_FEES_ROUTES.page + '?view=pending' },
      { label: 'Overdue', href: MANAGER_FINANCE_FEES_ROUTES.page + '?view=overdue' },
      { label: 'Payment History', href: MANAGER_FINANCE_FEES_ROUTES.page + '?view=history' },
      { label: 'Expenses', href: MANAGER_FINANCE_EXPENSES_ROUTES.page }
    ]
  },
  { 
    key: 'visitors', icon: UserCheck, href: MANAGER_VISITORS_REGISTER_ROUTES.page, label: 'Visitors',
    subItems: [
      { label: "Today's Visitors", href: MANAGER_VISITORS_REGISTER_ROUTES.page },
      { label: 'Pending', href: MANAGER_VISITORS_REGISTER_ROUTES.page + '?status=pending' },
      { label: 'Entry', href: MANAGER_VISITORS_REGISTER_ROUTES.page + '?view=entry' },
      { label: 'Exit', href: MANAGER_VISITORS_REGISTER_ROUTES.page + '?view=exit' },
      { label: 'History', href: MANAGER_VISITORS_REGISTER_ROUTES.page + '?view=history' }
    ]
  },
  { key: 'gate-logs', icon: LogIn, href: MANAGER_GATE_LOGS_REGISTER_ROUTES.page, label: 'Gate Logs' },
  { 
    key: 'complaints', icon: AlertCircle, href: MANAGER_COMPLAINTS_CASES_ROUTES.page, label: 'Complaints',
    subItems: [
      { label: 'New', href: MANAGER_COMPLAINTS_CASES_ROUTES.page },
      { label: 'In Progress', href: MANAGER_COMPLAINTS_CASES_ROUTES.page + '?status=progress' },
      { label: 'Resolved', href: MANAGER_COMPLAINTS_CASES_ROUTES.page + '?status=resolved' },
      { label: 'Closed', href: MANAGER_COMPLAINTS_CASES_ROUTES.page + '?status=closed' }
    ]
  },
  { 
    key: 'maintenance', icon: Wrench, href: MANAGER_MAINTENANCE_REPAIRS_ROUTES.page, label: 'Maintenance',
    subItems: [
      { label: 'Pending', href: MANAGER_MAINTENANCE_REPAIRS_ROUTES.page },
      { label: 'Assigned', href: MANAGER_MAINTENANCE_REPAIRS_ROUTES.page + '?status=assigned' },
      { label: 'In Progress', href: MANAGER_MAINTENANCE_REPAIRS_ROUTES.page + '?status=progress' },
      { label: 'Completed', href: MANAGER_MAINTENANCE_REPAIRS_ROUTES.page + '?status=completed' }
    ]
  },
  { 
    key: 'food', icon: Utensils, href: MANAGER_FOOD_EXECUTION_ROUTES.page, label: 'Mess / Food',
    subItems: [
      { label: "Today's Menu", href: MANAGER_FOOD_EXECUTION_ROUTES.page },
      { label: 'Menu', href: MANAGER_FOOD_EXECUTION_ROUTES.page + '?view=menu' },
      { label: 'Meal Attendance', href: MANAGER_FOOD_EXECUTION_ROUTES.page + '?view=attendance' },
      { label: 'Meal Count', href: MANAGER_FOOD_EXECUTION_ROUTES.page + '?view=count' },
      { label: 'Food Complaints', href: MANAGER_FOOD_EXECUTION_ROUTES.page + '?view=complaints' }
    ]
  },
  { 
    key: 'inventory', icon: Archive, href: MANAGER_INVENTORY_ITEMS_ROUTES.page, label: 'Inventory',
    subItems: [
      { label: 'Stock', href: MANAGER_INVENTORY_ITEMS_ROUTES.page },
      { label: 'Stock In', href: MANAGER_INVENTORY_ITEMS_ROUTES.page + '?view=in' },
      { label: 'Stock Out', href: MANAGER_INVENTORY_ITEMS_ROUTES.page + '?view=out' },
      { label: 'Low Stock', href: MANAGER_INVENTORY_ITEMS_ROUTES.page + '?view=low' },
      { label: 'Damage / Loss', href: MANAGER_INVENTORY_ITEMS_ROUTES.page + '?view=damage' }
    ]
  },
  { 
    key: 'staff', icon: Users, href: MANAGER_STAFF_DIRECTORY_ROUTES.page, label: 'Staff',
    subItems: [
      { label: 'Staff List', href: MANAGER_STAFF_DIRECTORY_ROUTES.page },
      { label: 'Duty', href: MANAGER_STAFF_DIRECTORY_ROUTES.page + '?view=duty' },
      { label: 'Attendance', href: MANAGER_STAFF_DIRECTORY_ROUTES.page + '?view=attendance' },
      { label: 'Tasks', href: MANAGER_STAFF_DIRECTORY_ROUTES.page + '?view=tasks' }
    ]
  },
  { key: 'broadcasts', icon: Radio, href: MANAGER_BROADCASTS_ANNOUNCEMENTS_ROUTES.page, label: 'Notices' },
  { key: 'housekeeping', icon: ClipboardCheck, href: MANAGER_HOUSEKEEPING_TASKS_ROUTES.page, label: 'Housekeeping' },
  { key: 'daily-ops', icon: ClipboardCheck, href: MANAGER_DAILY_OPERATIONS_CHECKLIST_ROUTES.page, label: 'Daily Operations' },
  { key: 'notifications', icon: Bell, href: MANAGER_NOTIFICATIONS_INBOX_ROUTES.page, label: 'Notifications' },
  { key: 'profile', icon: ShieldAlert, href: MANAGER_PROFILE_ACCOUNT_ROUTES.page, label: 'My Profile' }
];
