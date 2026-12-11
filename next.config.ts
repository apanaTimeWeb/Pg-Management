import type { NextConfig } from "next";
import { OWNER_SETTINGS_ROUTES } from './src/app/frontend_owner/owner_settings/owner_settings_url_config';
import { OWNER_NOTIFICATIONS_ROUTES } from './src/app/frontend_owner/owner_notifications/owner_notifications_url_config';
import { OWNER_PROFILE_ROUTES } from './src/app/frontend_owner/owner_profile/owner_profile_url_config';
import { OWNER_AUDIT_ROUTES } from './src/app/frontend_owner/owner_audit/owner_audit_url_config';
import { OWNER_REPORTS_ROUTES } from './src/app/frontend_owner/owner_reports/owner_reports_url_config';
import { OWNER_NOTICES_ROUTES } from './src/app/frontend_owner/owner_notices/owner_notices_url_config';
import { OWNER_FOOD_MENU_ROUTES } from './src/app/frontend_owner/owner_food/food_menu/owner_food_menu_url_config';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Legacy migration aliases for Superadmin and the relocated Owner screens.
  async redirects() {
    return [
      // Batch 12: preserve profile and settings aliases and query values.
      { source: '/manager/profile', destination: '/frontend_manager/manager_profile/profile_account', permanent: false },
      { source: '/frontend_manager/manager_profile', destination: '/frontend_manager/manager_profile/profile_account', permanent: false },
      { source: '/manager/settings', destination: '/frontend_manager/manager_settings/settings_configuration', permanent: false },
      { source: '/frontend_manager/manager_settings', destination: '/frontend_manager/manager_settings/settings_configuration', permanent: false },
      // Batch 11: independent outbound notices and inbound inbox aliases.
      { source: '/manager/broadcasts', destination: '/frontend_manager/manager_broadcasts/broadcasts_announcements', permanent: false },
      { source: '/frontend_manager/manager_broadcasts', destination: '/frontend_manager/manager_broadcasts/broadcasts_announcements', permanent: false },
      { source: '/manager/notifications', destination: '/frontend_manager/manager_notifications/notifications_inbox', permanent: false },
      { source: '/frontend_manager/manager_notifications', destination: '/frontend_manager/manager_notifications/notifications_inbox', permanent: false },
      // Batch 10: preserve staff directory aliases and query parameters.
      { source: '/manager/staff', destination: '/frontend_manager/manager_staff/staff_directory', permanent: false },
      { source: '/frontend_manager/manager_staff', destination: '/frontend_manager/manager_staff/staff_directory', permanent: false },
      // Batch 09: preserve existing inventory destination and query values.
      { source: '/manager/inventory', destination: '/frontend_manager/manager_inventory/inventory_items', permanent: false },
      { source: '/frontend_manager/manager_inventory', destination: '/frontend_manager/manager_inventory/inventory_items', permanent: false },
      // Batch 08: retain the existing mixed food screen and legacy query parameters.
      { source: '/manager/food', destination: '/frontend_manager/manager_food/food_execution', permanent: false },
      { source: '/frontend_manager/manager_food', destination: '/frontend_manager/manager_food/food_execution', permanent: false },
      // Batch 07: independent visitor and student gate-log destinations; retain query parameters.
      { source: '/manager/visitors', destination: '/frontend_manager/manager_visitors/visitors_register', permanent: false },
      { source: '/frontend_manager/manager_visitors', destination: '/frontend_manager/manager_visitors/visitors_register', permanent: false },
      { source: '/manager/gate-logs', destination: '/frontend_manager/manager_gate_logs/gate_logs_register', permanent: false },
      { source: '/frontend_manager/manager_gate_logs', destination: '/frontend_manager/manager_gate_logs/gate_logs_register', permanent: false },
      // Batch 06: preserve legacy operations destinations and query parameters.
      { source: '/manager/daily-operations', destination: '/frontend_manager/manager_daily_operations/daily_operations_checklist', permanent: false },
      { source: '/frontend_manager/manager_daily_operations', destination: '/frontend_manager/manager_daily_operations/daily_operations_checklist', permanent: false },
      { source: '/manager/housekeeping', destination: '/frontend_manager/manager_housekeeping/housekeeping_tasks', permanent: false },
      { source: '/frontend_manager/manager_housekeeping', destination: '/frontend_manager/manager_housekeeping/housekeeping_tasks', permanent: false },
      { source: '/manager/maintenance', destination: '/frontend_manager/manager_maintenance/maintenance_repairs', permanent: false },
      { source: '/frontend_manager/manager_maintenance', destination: '/frontend_manager/manager_maintenance/maintenance_repairs', permanent: false },
      { source: '/manager/complaints', destination: '/frontend_manager/manager_complaints/complaints_cases', permanent: false },
      { source: '/frontend_manager/manager_complaints', destination: '/frontend_manager/manager_complaints/complaints_cases', permanent: false },
      { source: '/manager/complaints/:id', destination: '/frontend_manager/manager_complaints/complaints_cases/:id', permanent: false },
      { source: '/frontend_manager/manager_complaints/:id((?!complaints_cases)[^/]+)', destination: '/frontend_manager/manager_complaints/complaints_cases/:id', permanent: false },
      // Manager finance aliases; retain original query parameters.
      { source: '/manager/finance', destination: '/frontend_manager/manager_finance', permanent: false },
      { source: '/manager/expenses', destination: '/frontend_manager/manager_finance/finance_expenses', permanent: false },
      { source: '/frontend_manager/manager_expenses', destination: '/frontend_manager/manager_finance/finance_expenses', permanent: false },
      // Manager rooms: preserve legacy listing and previously emitted detail links.
      { source: '/manager/rooms', destination: '/frontend_manager/manager_rooms/rooms_management', permanent: false },
      { source: '/manager/rooms/:id', destination: '/frontend_manager/manager_rooms/rooms_management?roomId=:id', permanent: false },
      // Manager students grouping; retain legacy links and query parameters.
      { source: '/manager/students', destination: '/frontend_manager/manager_students/students_directory', permanent: false },
      { source: '/manager/students/:id', destination: '/frontend_manager/manager_students/students_directory/:id', permanent: false },
      { source: '/frontend_manager/manager_students/:id((?!students_directory|students_check_in|students_attendance|students_leaves|students_documents)[^/]+)', destination: '/frontend_manager/manager_students/students_directory/:id', permanent: false },
      { source: '/frontend_manager/manager_check_in', destination: '/frontend_manager/manager_students/students_check_in', permanent: false },
      { source: '/manager/check-in', destination: '/frontend_manager/manager_students/students_check_in', permanent: false },
      { source: '/frontend_manager/manager_attendance', destination: '/frontend_manager/manager_students/students_attendance', permanent: false },
      { source: '/manager/attendance', destination: '/frontend_manager/manager_students/students_attendance', permanent: false },
      { source: '/frontend_manager/manager_leaves', destination: '/frontend_manager/manager_students/students_leaves', permanent: false },
      { source: '/manager/leaves', destination: '/frontend_manager/manager_students/students_leaves', permanent: false },
      { source: '/frontend_manager/manager_documents', destination: '/frontend_manager/manager_students/students_documents', permanent: false },
      { source: '/manager/documents', destination: '/frontend_manager/manager_students/students_documents', permanent: false },
      // Manager admissions migration aliases.
      { source: '/frontend_manager/manager_enquiries', destination: '/frontend_manager/manager_admissions/admissions_enquiries', permanent: false },
      { source: '/manager/enquiries', destination: '/frontend_manager/manager_admissions/admissions_enquiries', permanent: false },
      { source: '/manager/admissions', destination: '/frontend_manager/manager_admissions', permanent: false },
      // Manager dashboard grouping: preserve existing URLs without duplicate route trees.
      { source: '/manager/dashboard', destination: '/frontend_manager/manager_dashboard/dashboard_overview', permanent: false },
      { source: '/frontend_manager/manager_reports', destination: '/frontend_manager/manager_dashboard/dashboard_reports', permanent: false },
      { source: '/manager/reports', destination: '/frontend_manager/manager_dashboard/dashboard_reports', permanent: false },
      { source: '/frontend_manager/manager_activity_history', destination: '/frontend_manager/manager_dashboard/dashboard_activity_history', permanent: false },
      { source: OWNER_NOTICES_ROUTES.legacyRole, destination: OWNER_NOTICES_ROUTES.stored, permanent: false },
      { source: OWNER_FOOD_MENU_ROUTES.legacyRolePlanner, destination: OWNER_FOOD_MENU_ROUTES.page, permanent: false },
      { source: '/owner/maintenance', destination: '/frontend_owner/owner_maintenance/management', permanent: false },
      { source: '/frontend_owner/staff/all', destination: '/frontend_owner/owner_staff/staff_directory', permanent: false },
      { source: '/frontend_owner/staff/managers', destination: '/frontend_owner/owner_staff/staff_directory?view=managers', permanent: false },
      { source: '/frontend_owner/staff/cooks', destination: '/frontend_owner/owner_staff/staff_directory?view=cooks', permanent: false },
      { source: '/owner/payroll', destination: '/frontend_owner/owner_payroll/payroll_disbursements', permanent: false },
      { source: '/frontend_owner/owner_tax', destination: '/frontend_owner/owner_accounting/accounting_tax', permanent: false },
      { source: '/owner/tax', destination: '/frontend_owner/owner_accounting/accounting_tax', permanent: false },
      { source: '/frontend_owner/accounts/vendors', destination: '/frontend_owner/owner_vendors/vendors_directory', permanent: false },
      { source: '/frontend_owner/accounts/reports', destination: '/frontend_owner/owner_accounting/accounting_transactions?view=reports', permanent: false },
      { source: '/frontend_owner/accounts/income', destination: '/frontend_owner/owner_accounting/accounting_transactions', permanent: false },
      { source: '/frontend_owner/accounts/expenses', destination: '/frontend_owner/owner_accounting/accounting_transactions?view=expenses', permanent: false },
      { source: '/frontend_owner/fees_payments/fines', destination: '/frontend_owner/owner_billing/billing_rent?view=fines', permanent: false },
      { source: '/frontend_owner/fees_payments/refunds', destination: '/frontend_owner/owner_billing/billing_rent?view=refunds', permanent: false },
      { source: '/frontend_owner/fees_payments/payments', destination: '/frontend_owner/owner_billing/billing_rent?view=payments', permanent: false },
      { source: '/frontend_owner/fees_payments/receipts', destination: '/frontend_owner/owner_billing/billing_rent?view=receipts', permanent: false },
      { source: '/frontend_owner/fees_payments/rent', destination: '/frontend_owner/owner_billing/billing_rent', permanent: false },
      { source: '/frontend_owner/fees_payments/dues', destination: '/frontend_owner/owner_billing/billing_rent?view=dues', permanent: false },
      { source: '/frontend_owner/attendance', destination: '/frontend_owner/owner_attendance/attendance_records', permanent: false },
      { source: '/owner/attendance', destination: '/frontend_owner/owner_attendance/attendance_records?view=staff', permanent: false },
      { source: '/frontend_owner/check_in_out', destination: '/frontend_owner/owner_checkin_checkout/checkin_checkout_records', permanent: false },
      { source: '/frontend_owner/checkin_checkout/checkin', destination: '/frontend_owner/owner_checkin_checkout/checkin_checkout_records?view=checkin', permanent: false },
      { source: '/frontend_owner/checkin_checkout/checkout', destination: '/frontend_owner/owner_checkin_checkout/checkin_checkout_records?view=checkout', permanent: false },
      { source: '/frontend_owner/checkin_checkout/history', destination: '/frontend_owner/owner_checkin_checkout/checkin_checkout_records?view=history', permanent: false },
      { source: '/frontend_owner/checkin_checkout/transfers', destination: '/frontend_owner/owner_checkin_checkout/checkin_checkout_records?view=transfers', permanent: false },
      { source: '/frontend_owner/students/all', destination: '/frontend_owner/owner_students/students_directory?view=overview', permanent: false },
      { source: '/frontend_owner/students/active', destination: '/frontend_owner/owner_students/students_directory?view=Active', permanent: false },
      { source: '/frontend_owner/students/pending', destination: '/frontend_owner/owner_students/students_directory?view=Pending', permanent: false },
      { source: '/frontend_owner/students/notice_period', destination: '/frontend_owner/owner_students/students_directory?view=Notice%20Period', permanent: false },
      { source: '/frontend_owner/students/checked_out', destination: '/frontend_owner/owner_students/students_directory?view=Checked%20Out', permanent: false },
      { source: '/frontend_owner/admissions/enquiries', destination: '/frontend_owner/owner_crm/crm_enquiries', permanent: false },
      { source: '/frontend_owner/admissions/applications', destination: '/frontend_owner/owner_admissions/admissions_applications', permanent: false },
      { source: '/frontend_owner/admissions/verification', destination: '/frontend_owner/owner_admissions/admissions_applications?view=Verification', permanent: false },
      { source: '/frontend_owner/admissions/approved', destination: '/frontend_owner/owner_admissions/admissions_applications?view=Approved', permanent: false },
      { source: '/frontend_owner/admissions/rejected', destination: '/frontend_owner/owner_admissions/admissions_applications?view=Rejected', permanent: false },
      { source: '/owner/students', destination: '/frontend_owner/owner_students/students_directory', permanent: false },
      { source: '/owner/students/:id', destination: '/frontend_owner/owner_students/students_directory/:id', permanent: false },
      { source: '/frontend_owner/pg_management/properties', destination: '/frontend_owner/owner_properties/properties_directory?view=overview', permanent: false },
      { source: '/frontend_owner/pg_management/buildings', destination: '/frontend_owner/owner_properties/properties_buildings', permanent: false },
      { source: '/frontend_owner/pg_management/floors', destination: '/frontend_owner/owner_properties/properties_floors', permanent: false },
      { source: '/frontend_owner/pg_management/info', destination: '/frontend_owner/owner_properties/properties_information', permanent: false },
      { source: '/frontend_owner/rooms_beds/rooms', destination: '/frontend_owner/owner_rooms/rooms_directory?view=overview', permanent: false },
      { source: '/frontend_owner/rooms_beds/beds', destination: '/frontend_owner/owner_beds/beds_directory', permanent: false },
      { source: '/frontend_owner/rooms_beds/occupancy', destination: '/frontend_owner/owner_beds/beds_directory?view=Occupied', permanent: false },
      { source: '/frontend_owner/rooms_beds/available', destination: '/frontend_owner/owner_beds/beds_directory?view=Available', permanent: false },
      { source: '/frontend_owner/rooms_beds/maintenance', destination: '/frontend_owner/owner_beds/beds_directory?view=Maintenance', permanent: false },
      { source: '/frontend_owner/owner_properties/create', destination: '/frontend_owner/owner_properties/properties_directory/create', permanent: false },
      { source: '/owner/properties/:id', destination: '/frontend_owner/owner_properties/properties_directory/:id', permanent: false },
      { source: '/owner/rooms/:id', destination: '/frontend_owner/owner_rooms/rooms_directory/:id', permanent: false },
      { source: OWNER_REPORTS_ROUTES.legacyAnalytics, destination: OWNER_REPORTS_ROUTES.analytics, permanent: false },
      { source: OWNER_REPORTS_ROUTES.legacyRole, destination: OWNER_REPORTS_ROUTES.businessIntelligence, permanent: false },
      { source: OWNER_PROFILE_ROUTES.legacy, destination: OWNER_PROFILE_ROUTES.details, permanent: false },
      { source: OWNER_SETTINGS_ROUTES.legacySample, destination: OWNER_SETTINGS_ROUTES.sample, permanent: false },
      { source: OWNER_SETTINGS_ROUTES.legacyRole, destination: OWNER_SETTINGS_ROUTES.configuration, permanent: false },
      { source: OWNER_NOTIFICATIONS_ROUTES.legacy, destination: OWNER_NOTIFICATIONS_ROUTES.inbox, permanent: false },
      { source: '/frontend_owner/security_deposit', destination: '/frontend_owner/owner_security_deposit/security_deposit_records', permanent: false },
      { source: '/frontend_owner/visitors', destination: '/frontend_owner/owner_visitors/visitors_register', permanent: false },
      { source: '/frontend_owner/leave_outing', destination: '/frontend_owner/owner_leave_outing/leave_outing_requests', permanent: false },
      { source: OWNER_AUDIT_ROUTES.legacy, destination: OWNER_AUDIT_ROUTES.logs, permanent: false },
      {
        "source": "/frontend_superadmin/superadmin_pgs/:path*",
        "destination": "/frontend_superadmin/superadmin_properties/:path*",
        "permanent": false
      },
      {
        "source": "/frontend_superadmin/superadmin_audit_logs/:path*",
        "destination": "/frontend_superadmin/superadmin_audit/:path*",
        "permanent": false
      },
      {
        "source": "/frontend_superadmin/superadmin_system_management/:path*",
        "destination": "/frontend_superadmin/superadmin_infrastructure/:path*",
        "permanent": false
      },
      {
        "source": "/frontend_superadmin/superadmin_data_management/:path*",
        "destination": "/frontend_superadmin/superadmin_data_governance/:path*",
        "permanent": false
      },
      {
        "source": "/superadmin/dashboard",
        "destination": "/frontend_superadmin/superadmin_dashboard",
        "permanent": false
      },
      {
        "source": "/superadmin/analytics",
        "destination": "/frontend_superadmin/superadmin_analytics",
        "permanent": false
      },
      {
        "source": "/superadmin/audit-logs",
        "destination": "/frontend_superadmin/superadmin_audit",
        "permanent": false
      },
      {
        "source": "/superadmin/feature-flags",
        "destination": "/frontend_superadmin/superadmin_feature_flags",
        "permanent": false
      },
      {
        "source": "/superadmin/owners",
        "destination": "/frontend_superadmin/superadmin_owners",
        "permanent": false
      },
      {
        "source": "/superadmin/plans",
        "destination": "/frontend_superadmin/superadmin_plans",
        "permanent": false
      },
      {
        "source": "/superadmin/settings",
        "destination": "/frontend_superadmin/superadmin_settings",
        "permanent": false
      },
      {
        "source": "/superadmin/tickets",
        "destination": "/frontend_superadmin/superadmin_tickets",
        "permanent": false
      },
      {
        "source": "/superadmin/login",
        "destination": "/frontend_superadmin/superadmin_login",
        "permanent": false
      },
      {
        "source": "/superadmin/pgs",
        "destination": "/frontend_superadmin/superadmin_properties",
        "permanent": false
      },
      {
        "source": "/superadmin/owner-requests",
        "destination": "/frontend_superadmin/superadmin_owners?tab=pending",
        "permanent": false
      },
      {
        "source": "/superadmin/create-owner",
        "destination": "/frontend_superadmin/superadmin_owners?tab=create",
        "permanent": false
      }
    ];
  },
  async rewrites() {
    return { beforeFiles: [], afterFiles: [], fallback: [
      { source: '/frontend_superadmin/superadmin_owners/:id', destination: '/frontend_superadmin/superadmin_owners/owners_detail/:id' },
      { source: '/superadmin/owners/:id', destination: '/frontend_superadmin/superadmin_owners/owners_detail/:id' },
    ] };
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
