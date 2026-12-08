// Navigation metadata only. Candidate URLs are not registered routes or permissions.
import en from '@/app/frontend_admin/admin_navigation/locales/admin_navigation_en.json';
import hi from '@/app/frontend_admin/admin_navigation/locales/admin_navigation_hi.json';

export type AdminNavigationLocale = 'en' | 'hi';
export type AdminNavigationLabel = keyof typeof en;
export type AdminNavigationTranslate = (key: AdminNavigationLabel) => string;
export const ADMIN_NAVIGATION_ROOT = '/frontend_admin' as const;
export const ADMIN_NAVIGATION_LOCALE_KEY = 'spg_ui_owner_lang' as const;
export const ADMIN_NAVIGATION_LOCALE_EVENT = 'smartpg-admin-locale-changed' as const;

const dictionaries: Record<AdminNavigationLocale, Record<AdminNavigationLabel, string>> = { en, hi };
export function adminNavigationTranslator(locale: AdminNavigationLocale): AdminNavigationTranslate {
  return (key) => dictionaries[locale][key];
}

export const ADMIN_NAVIGATION_DOMAINS = [
  { key: 'admin_dashboard', leaves: [
    { key: 'dashboard_overview', path: '/frontend_admin/admin_dashboard/dashboard_overview' },
  ] },
  { key: 'admin_accommodation', leaves: [
    { key: 'accommodation_properties', path: '/frontend_admin/admin_accommodation/accommodation_properties' },
    { key: 'accommodation_structure', path: '/frontend_admin/admin_accommodation/accommodation_structure' },
    { key: 'accommodation_rooms', path: '/frontend_admin/admin_accommodation/accommodation_rooms' },
    { key: 'accommodation_beds', path: '/frontend_admin/admin_accommodation/accommodation_beds' },
  ] },
  { key: 'admin_students', leaves: [
    { key: 'students_directory', path: '/frontend_admin/admin_students/students_directory' },
    { key: 'students_enquiries', path: '/frontend_admin/admin_students/students_enquiries' },
    { key: 'students_admissions', path: '/frontend_admin/admin_students/students_admissions' },
    { key: 'students_residency', path: '/frontend_admin/admin_students/students_residency' },
  ] },
  { key: 'admin_finance', leaves: [
    { key: 'finance_billing', path: '/frontend_admin/admin_finance/finance_billing' },
    { key: 'finance_accounting', path: '/frontend_admin/admin_finance/finance_accounting' },
    { key: 'finance_vendors', path: '/frontend_admin/admin_finance/finance_vendors' },
    { key: 'finance_security_deposits', path: '/frontend_admin/admin_finance/finance_security_deposits' },
    { key: 'finance_payroll', path: '/frontend_admin/admin_finance/finance_payroll' },
    { key: 'finance_tax_compliance', path: '/frontend_admin/admin_finance/finance_tax_compliance' },
    { key: 'finance_subscription', path: '/frontend_admin/admin_finance/finance_subscription' },
  ] },
  { key: 'admin_staff', leaves: [
    { key: 'staff_directory', path: '/frontend_admin/admin_staff/staff_directory' },
  ] },
  { key: 'admin_attendance', leaves: [
    { key: 'attendance_student_records', path: '/frontend_admin/admin_attendance/attendance_student_records' },
    { key: 'attendance_staff_records', path: '/frontend_admin/admin_attendance/attendance_staff_records' },
    { key: 'attendance_leave_outing', path: '/frontend_admin/admin_attendance/attendance_leave_outing' },
    { key: 'attendance_visitors', path: '/frontend_admin/admin_attendance/attendance_visitors' },
  ] },
  { key: 'admin_food', leaves: [
    { key: 'food_menu', path: '/frontend_admin/admin_food/food_menu' },
    { key: 'food_meal_operations', path: '/frontend_admin/admin_food/food_meal_operations' },
    { key: 'food_stock', path: '/frontend_admin/admin_food/food_stock' },
  ] },
  { key: 'admin_maintenance', leaves: [
    { key: 'maintenance_complaints', path: '/frontend_admin/admin_maintenance/maintenance_complaints' },
    { key: 'maintenance_repairs', path: '/frontend_admin/admin_maintenance/maintenance_repairs' },
    { key: 'maintenance_contracts', path: '/frontend_admin/admin_maintenance/maintenance_contracts' },
    { key: 'maintenance_inventory', path: '/frontend_admin/admin_maintenance/maintenance_inventory' },
  ] },
  { key: 'admin_communication', leaves: [
    { key: 'communication_notices', path: '/frontend_admin/admin_communication/communication_notices' },
    { key: 'communication_notifications', path: '/frontend_admin/admin_communication/communication_notifications' },
    { key: 'communication_documents', path: '/frontend_admin/admin_communication/communication_documents' },
  ] },
  { key: 'admin_reports', leaves: [
    { key: 'reports_analytics', path: '/frontend_admin/admin_reports/reports_analytics' },
    { key: 'reports_audit_logs', path: '/frontend_admin/admin_reports/reports_audit_logs' },
  ] },
  { key: 'admin_settings', leaves: [
    { key: 'settings_property_rules', path: '/frontend_admin/admin_settings/settings_property_rules' },
  ] },
  { key: 'admin_profile', leaves: [
    { key: 'profile_account', path: '/frontend_admin/admin_profile/profile_account' },
  ] },
] as const satisfies readonly { key: AdminNavigationLabel; leaves: readonly { key: AdminNavigationLabel; path: string }[] }[];

export type AdminNavigationLeaf = (typeof ADMIN_NAVIGATION_DOMAINS)[number]['leaves'][number];

// Batch 006: zero authorized/implemented candidate routes. Changing this list
// requires the later route/security gate; client metadata never authorizes access.
const READY_ROUTES: readonly string[] = [];
export function isAdminNavigationRouteReady(path: string): boolean {
  return READY_ROUTES.includes(path);
}

export function adminNavigationDefaultRoute(): string | null {
  const first = ADMIN_NAVIGATION_DOMAINS.flatMap((domain) => [...domain.leaves] as AdminNavigationLeaf[])
    .find((leaf) => isAdminNavigationRouteReady(leaf.path));
  return first?.path ?? null;
}
