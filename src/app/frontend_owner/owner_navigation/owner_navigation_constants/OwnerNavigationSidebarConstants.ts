import { LayoutDashboard, Building, Bed, Users, ClipboardCheck, DoorOpen, Wallet, ShieldCheck, Calculator, UserCog, UtensilsCrossed, CalendarCheck, PlaneTakeoff, Wrench, Package, Megaphone, FileText, TrendingUp, Bell, Settings, History as HistoryIcon, User } from 'lucide-react';
import { OWNER_SECURITY_DEPOSIT_RECORDS_URLS } from '@/app/frontend_owner/owner_security_deposit/security_deposit_records/config/owner_security_deposit_records.url_config';
import { OWNER_VISITORS_REGISTER_URLS } from '@/app/frontend_owner/owner_visitors/visitors_register/config/owner_visitors_register.url_config';
import { OWNER_LEAVE_OUTING_REQUESTS_URLS } from '@/app/frontend_owner/owner_leave_outing/leave_outing_requests/config/owner_leave_outing_requests.url_config';
import { OWNER_AUDIT_ROUTES } from '@/app/frontend_owner/owner_audit/owner_audit_url_config';
import { OWNER_REPORTS_ROUTES } from '@/app/frontend_owner/owner_reports/owner_reports_url_config';
import { OWNER_PROFILE_ROUTES } from '@/app/frontend_owner/owner_profile/owner_profile_url_config';
import { OWNER_SETTINGS_ROUTES } from '@/app/frontend_owner/owner_settings/owner_settings_url_config';
import { OWNER_NOTIFICATIONS_ROUTES } from '@/app/frontend_owner/owner_notifications/owner_notifications_url_config';
import { OWNER_PROPERTIES_DIRECTORY_URLS } from '@/app/frontend_owner/owner_properties/properties_directory/config/owner_properties_directory.url_config';
import { OWNER_PROPERTIES_BUILDINGS_URLS } from '@/app/frontend_owner/owner_properties/properties_buildings/config/owner_properties_buildings.url_config';
import { OWNER_PROPERTIES_FLOORS_URLS } from '@/app/frontend_owner/owner_properties/properties_floors/config/owner_properties_floors.url_config';
import { OWNER_PROPERTIES_INFORMATION_URLS } from '@/app/frontend_owner/owner_properties/properties_information/config/owner_properties_information.url_config';
import { OWNER_ROOMS_DIRECTORY_URLS } from '@/app/frontend_owner/owner_rooms/rooms_directory/config/owner_rooms_directory.url_config';
import { OWNER_BEDS_DIRECTORY_URLS } from '@/app/frontend_owner/owner_beds/beds_directory/config/owner_beds_directory.url_config';
import { OWNER_STUDENTS_DIRECTORY_URLS } from '@/app/frontend_owner/owner_students/students_directory/config/owner_students_directory.url_config';
import { OWNER_CRM_ENQUIRIES_URLS } from '@/app/frontend_owner/owner_crm/crm_enquiries/config/owner_crm_enquiries.url_config';
import { OWNER_ADMISSIONS_APPLICATIONS_URLS } from '@/app/frontend_owner/owner_admissions/admissions_applications/config/owner_admissions_applications.url_config';
import { OWNER_CHECKIN_CHECKOUT_RECORDS_ROUTES } from '@/app/frontend_owner/owner_checkin_checkout/checkin_checkout_records/config/owner_checkin_checkout_records.url_config';
import { OWNER_ATTENDANCE_RECORDS_ROUTES } from '@/app/frontend_owner/owner_attendance/attendance_records/config/owner_attendance_records.url_config';
import { OWNER_BILLING_RENT_ROUTES } from '@/app/frontend_owner/owner_billing/billing_rent/config/owner_billing_rent.url_config';
import { OWNER_ACCOUNTING_TRANSACTIONS_ROUTES } from '@/app/frontend_owner/owner_accounting/accounting_transactions/config/owner_accounting_transactions.url_config';
import { OWNER_VENDORS_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_vendors/vendors_directory/config/owner_vendors_directory.url_config';
import { OWNER_ACCOUNTING_TAX_ROUTES } from '@/app/frontend_owner/owner_accounting/accounting_tax/config/owner_accounting_tax.url_config';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';
import { OWNER_INVENTORY_SIDEBAR_LINKS } from '@/app/frontend_owner/owner_inventory/owner_inventory_constants/OwnerInventoryNavigation';
import { OWNER_MAINTENANCE_PREVENTIVE_ROUTES } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_url_config';
import { OWNER_COMPLAINTS_TICKETS_ROUTES } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_url_config';
import { OWNER_FOOD_ROUTES } from '@/app/frontend_owner/owner_food/owner_food_url_config';
import { OWNER_NOTICES_ROUTES } from '@/app/frontend_owner/owner_notices/owner_notices_url_config';
import { OWNER_DOCUMENTS_ROUTES } from '@/app/frontend_owner/owner_documents/owner_documents_url_config';
import type { OwnerNavigationItemConfig } from '../owner_navigation_types/OwnerNavigationTypes';

/** Existing sidebar labels, icons, order and destinations; no new role visibility rules. */
export const OWNER_NAVIGATION_ITEMS: readonly OwnerNavigationItemConfig[] = [
  { key: 'dashboard', label: 'Dashboard', href: '/frontend_owner/dashboard', icon: LayoutDashboard },
  { key: 'pg_management', label: 'PG Management', icon: Building, subItems: [
      { label: 'Properties', href: OWNER_PROPERTIES_DIRECTORY_URLS.overview },
      { label: 'Buildings', href: OWNER_PROPERTIES_BUILDINGS_URLS.page },
      { label: 'Floors', href: OWNER_PROPERTIES_FLOORS_URLS.page },
      { label: 'PG Information', href: OWNER_PROPERTIES_INFORMATION_URLS.page },
  ]},
  { key: 'rooms_beds', label: 'Rooms & Beds', icon: Bed, subItems: [
      { label: 'Rooms', href: OWNER_ROOMS_DIRECTORY_URLS.overview },
      { label: 'Beds', href: OWNER_BEDS_DIRECTORY_URLS.page },
      { label: 'Occupancy', href: OWNER_BEDS_DIRECTORY_URLS.occupancy },
      { label: 'Available Beds', href: OWNER_BEDS_DIRECTORY_URLS.available },
      { label: 'Maintenance Beds', href: OWNER_BEDS_DIRECTORY_URLS.maintenance },
  ]},
  { key: 'students', label: 'Students', icon: Users, subItems: [
      { label: 'All Students', href: OWNER_STUDENTS_DIRECTORY_URLS.overview },
      { label: 'Directory', href: OWNER_STUDENTS_DIRECTORY_URLS.page },
      { label: 'Active', href: OWNER_STUDENTS_DIRECTORY_URLS.active },
      { label: 'Pending', href: OWNER_STUDENTS_DIRECTORY_URLS.pending },
      { label: 'Notice Period', href: OWNER_STUDENTS_DIRECTORY_URLS.noticePeriod },
      { label: 'Checked Out', href: OWNER_STUDENTS_DIRECTORY_URLS.checkedOut },
  ]},
  { key: 'crm', label: 'Enquiries', href: OWNER_CRM_ENQUIRIES_URLS.page, icon: ClipboardCheck },
  { key: 'admissions', label: 'Admissions', icon: ClipboardCheck, subItems: [
      { label: 'Applications', href: OWNER_ADMISSIONS_APPLICATIONS_URLS.page },
      { label: 'Verification', href: OWNER_ADMISSIONS_APPLICATIONS_URLS.verification },
      { label: 'Approved', href: OWNER_ADMISSIONS_APPLICATIONS_URLS.approved },
      { label: 'Rejected', href: OWNER_ADMISSIONS_APPLICATIONS_URLS.rejected },
  ]},
  { key: 'checkin_checkout', label: 'Check-in / Check-out', href: OWNER_CHECKIN_CHECKOUT_RECORDS_ROUTES.page, icon: DoorOpen },
  { key: 'fees_payments', label: 'Fees & Payments', icon: Wallet, subItems: [
      { label: 'Rent', href: OWNER_BILLING_RENT_ROUTES.rent },
      { label: 'Dues', href: OWNER_BILLING_RENT_ROUTES.dues },
      { label: 'Payments', href: OWNER_BILLING_RENT_ROUTES.payments },
      { label: 'Receipts', href: OWNER_BILLING_RENT_ROUTES.receipts },
      { label: 'Fines', href: OWNER_BILLING_RENT_ROUTES.fines },
      { label: 'Refunds', href: OWNER_BILLING_RENT_ROUTES.refunds },
  ]},
  { key: 'security_deposit', label: 'Security Deposit', href: OWNER_SECURITY_DEPOSIT_RECORDS_URLS.page, icon: ShieldCheck },
  { key: 'accounts', label: 'Accounts', icon: Calculator, subItems: [
      { label: 'Income', href: OWNER_ACCOUNTING_TRANSACTIONS_ROUTES.income },
      { label: 'Expenses', href: OWNER_ACCOUNTING_TRANSACTIONS_ROUTES.expenses },
      { label: 'Financial Reports', href: OWNER_ACCOUNTING_TRANSACTIONS_ROUTES.reports },
      { label: 'Tax & Compliance', href: OWNER_ACCOUNTING_TAX_ROUTES.page },
  ]},
  { key: 'vendors', label: 'Vendors', href: OWNER_VENDORS_DIRECTORY_ROUTES.page, icon: Calculator },
  { key: 'staff', label: 'Staff', icon: UserCog, subItems: [
      { label: 'All Staff', href: OWNER_STAFF_DIRECTORY_ROUTES.all },
      { label: 'Managers', href: OWNER_STAFF_DIRECTORY_ROUTES.managers },
      { label: 'Cooks', href: OWNER_STAFF_DIRECTORY_ROUTES.cooks },
  ]},
  { key: 'mess_food', label: 'Mess / Food', href: OWNER_FOOD_ROUTES.overview, icon: UtensilsCrossed },
  { key: 'attendance', label: 'Attendance', href: OWNER_ATTENDANCE_RECORDS_ROUTES.students, icon: CalendarCheck },
  { key: 'leave_outing', label: 'Leave / Outing', href: OWNER_LEAVE_OUTING_REQUESTS_URLS.page, icon: PlaneTakeoff },
  { key: 'visitors', label: 'Visitors', href: OWNER_VISITORS_REGISTER_URLS.page, icon: Users },
  { key: 'complaints_maintenance', label: 'Complaints & Maint.', icon: Wrench, subItems: [
      { label: 'Complaints', href: OWNER_COMPLAINTS_TICKETS_ROUTES.complaints },
      { label: 'Maintenance', href: OWNER_MAINTENANCE_PREVENTIVE_ROUTES.sample },
      { label: 'Assignments', href: OWNER_COMPLAINTS_TICKETS_ROUTES.assignments },
      { label: 'History', href: OWNER_COMPLAINTS_TICKETS_ROUTES.history },
  ]},
  { key: 'inventory', label: 'Inventory', icon: Package, subItems: OWNER_INVENTORY_SIDEBAR_LINKS },
  { key: 'notices', label: 'Notices', href: OWNER_NOTICES_ROUTES.sample, icon: Megaphone },
  { key: 'documents', label: 'Documents', href: OWNER_DOCUMENTS_ROUTES.directory, icon: FileText },
  { key: 'reports_analytics', label: 'Reports & Analytics', href: OWNER_REPORTS_ROUTES.analytics, icon: TrendingUp },
  { key: 'notifications', label: 'Notifications', href: OWNER_NOTIFICATIONS_ROUTES.inbox, icon: Bell },
  { key: 'pg_settings', label: 'PG Settings', href: OWNER_SETTINGS_ROUTES.sample, icon: Settings },
  { key: 'activity_audit', label: 'Activity / Audit', href: OWNER_AUDIT_ROUTES.logs, icon: HistoryIcon },
  { key: 'my_profile', label: 'My Profile', href: OWNER_PROFILE_ROUTES.details, icon: User },
];
