// @ts-nocheck
'use client';

// RESPONSIBILITY: Renders the OwnerLayout component. Receives data via props/hooks.

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LayoutDashboard, Building2, Bed, Users, Wallet, UtensilsCrossed, Settings, LogOut, Bell, Building, Menu, X, Wrench, CalendarCheck, MessageSquare, Megaphone, TrendingUp, Search, Plus, User, ClipboardCheck, DoorOpen, ShieldCheck, Calculator, UserCog, PlaneTakeoff, Package, FileText, History as HistoryIcon, ChevronDown, ChevronRight, Check } from 'lucide-react';

import { getSession, clearSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { useOwnerI18n } from '@/app/frontend_owner/OwnerI18n';
import { OwnerForcePasswordChangeModal } from '@/app/frontend_owner/owner_components/OwnerForcePasswordChangeModal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LogoutModal } from '@/components/ui/LogoutModal';
import type { DictKey } from '@/app/frontend_owner/OwnerI18n';

import { OWNER_SECURITY_DEPOSIT_RECORDS_URLS } from '@/app/frontend_owner/owner_security_deposit/security_deposit_records/config/owner_security_deposit_records.url_config';
import { OWNER_VISITORS_REGISTER_URLS } from '@/app/frontend_owner/owner_visitors/visitors_register/config/owner_visitors_register.url_config';
import { OWNER_LEAVE_OUTING_REQUESTS_URLS } from '@/app/frontend_owner/owner_leave_outing/leave_outing_requests/config/owner_leave_outing_requests.url_config';
import { OWNER_AUDIT_ROUTES } from '@/app/frontend_owner/owner_audit/owner_audit_url_config';

import { OWNER_REPORTS_ROUTES } from '@/app/frontend_owner/owner_reports/owner_reports_url_config';
import { OWNER_PROFILE_ROUTES } from '@/app/frontend_owner/owner_profile/owner_profile_url_config';
import { OWNER_SETTINGS_ROUTES } from '@/app/frontend_owner/owner_settings/owner_settings_url_config';
import { OWNER_NOTIFICATIONS_ROUTES } from '@/app/frontend_owner/owner_notifications/owner_notifications_url_config';
import { OwnerNavigationNotificationBell } from '@/app/frontend_owner/owner_navigation/owner_navigation_components/OwnerNavigationNotificationBell';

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

import { OWNER_INVENTORY_ROUTES } from '@/app/frontend_owner/owner_inventory/owner_inventory_url_config';
import { OWNER_INVENTORY_SIDEBAR_LINKS } from '@/app/frontend_owner/owner_inventory/owner_inventory_constants/OwnerInventoryNavigation';
import { OWNER_MAINTENANCE_ROUTES } from '@/app/frontend_owner/owner_maintenance/owner_maintenance_url_config';
import { OWNER_MAINTENANCE_PREVENTIVE_ROUTES } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_url_config';
import { OWNER_COMPLAINTS_TICKETS_ROUTES } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_url_config';
import { resolveOwnerComplaintsTicketsView } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities';

import { OWNER_FOOD_ROUTES } from '@/app/frontend_owner/owner_food/owner_food_url_config';

import { OWNER_NOTICES_ROUTES } from '@/app/frontend_owner/owner_notices/owner_notices_url_config';
import { OWNER_DOCUMENTS_ROUTES } from '@/app/frontend_owner/owner_documents/owner_documents_url_config';

const NAV_ITEMS = [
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

function NavItemComponent({ item, pathname, isMobileMenuOpen, setIsMobileMenuOpen, complaintView }: any) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  
  const hasActiveChild = item.subItems?.some((sub: any) => { const path = sub.href.split('?')[0]; return pathname === path || pathname.startsWith(path + '/') || (item.key === 'complaints_maintenance' && sub.href === OWNER_MAINTENANCE_PREVENTIVE_ROUTES.sample && (pathname === OWNER_MAINTENANCE_ROUTES.page || pathname.startsWith(OWNER_MAINTENANCE_ROUTES.page + '/'))); });
  const isActive = pathname === item.href || pathname.startsWith(item.href + '/') || hasActiveChild || (item.key === 'pg_settings' && (pathname === OWNER_SETTINGS_ROUTES.page || pathname.startsWith(OWNER_SETTINGS_ROUTES.page + '/'))) || (item.key === 'notifications' && (pathname === OWNER_NOTIFICATIONS_ROUTES.page || pathname.startsWith(OWNER_NOTIFICATIONS_ROUTES.page + '/'))) || (item.key === 'my_profile' && (pathname === OWNER_PROFILE_ROUTES.page || pathname.startsWith(OWNER_PROFILE_ROUTES.page + '/'))) || (item.key === 'activity_audit' && (pathname === OWNER_AUDIT_ROUTES.page || pathname.startsWith(OWNER_AUDIT_ROUTES.page + '/'))) || (item.key === 'reports_analytics' && (pathname === OWNER_REPORTS_ROUTES.page || pathname.startsWith(OWNER_REPORTS_ROUTES.page + '/'))) || (item.key === 'documents' && (pathname === OWNER_DOCUMENTS_ROUTES.page || pathname.startsWith(OWNER_DOCUMENTS_ROUTES.page + '/'))) || (item.key === 'notices' && (pathname === OWNER_NOTICES_ROUTES.page || pathname.startsWith(OWNER_NOTICES_ROUTES.page + '/'))) || (item.key === 'mess_food' && (pathname === OWNER_FOOD_ROUTES.page || pathname.startsWith(OWNER_FOOD_ROUTES.page + '/')));

  // Auto-expand if a child is active
  React.useEffect(() => {
    if (hasActiveChild) {
      setIsOpen(true);
    }
  }, [hasActiveChild]);

  if (item.subItems) {
    return (
      <div className="mb-1">
        <button
          onClick={() => {
            if (!isOpen) {
              setIsOpen(true);
              if (item.subItems && item.subItems.length > 0) {
                router.push(item.subItems[0].href);
              }
            } else {
              setIsOpen(false);
            }
          }}
          className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold motion-safe:transition-all ${
            isActive || isOpen
              ? 'text-white'
              : 'text-secondary hover:bg-page hover:text-primary'
          }`}
          style={isActive || isOpen ? { background: '#2D7D9A' } : {}}
        >
          <div className="flex items-center gap-3">
            <item.icon className={`w-4 h-4 ${isActive || isOpen ? 'text-white' : 'text-secondary'}`} />
            {item.label}
          </div>
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
        
        {isOpen && (
          <div className="mt-1 pl-4 space-y-1">
            {item.subItems.map((sub: any) => {
              const isComplaintView = item.key === 'complaints_maintenance' && sub.href.startsWith(OWNER_COMPLAINTS_TICKETS_ROUTES.page + '?');
              const isMaintenanceView = item.key === 'complaints_maintenance' && sub.href === OWNER_MAINTENANCE_PREVENTIVE_ROUTES.sample;
              const isInventoryItemsView = item.key === 'inventory' && sub.href === OWNER_INVENTORY_ROUTES.items;
              const isSubActive = isInventoryItemsView
                ? pathname === OWNER_INVENTORY_ROUTES.items || pathname === OWNER_INVENTORY_ROUTES.kitchenStock
                : isMaintenanceView
                ? pathname === OWNER_MAINTENANCE_ROUTES.page || pathname.startsWith(OWNER_MAINTENANCE_ROUTES.page + '/')
                : isComplaintView
                ? pathname === OWNER_COMPLAINTS_TICKETS_ROUTES.page && complaintView !== undefined && sub.href === OWNER_COMPLAINTS_TICKETS_ROUTES[complaintView]
                : pathname === sub.href || pathname.startsWith(sub.href + '/');
              return (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-semibold motion-safe:transition-all ${
                    isSubActive
                      ? 'text-[#F5A623] bg-card/5'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${isSubActive ? 'bg-[#F5A623]' : 'bg-secondary'}`} />
                  {sub.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mb-1">
      <Link href={item.href} onClick={() => setIsMobileMenuOpen(false)}
        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold motion-safe:transition-all ${
          isActive
            ? 'text-white shadow-md'
            : 'text-secondary hover:bg-page hover:text-primary'
        }`}
        style={isActive ? { background: '#2D7D9A' } : {}}
      >
        <item.icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-secondary'}`} />
        {item.label}
      </Link>
    </div>
  );
}

/** Only the Complaint group reads query state; unrelated sidebar behavior is unchanged. */
function ComplaintNavItem(props: React.ComponentProps<typeof NavItemComponent>) {
  const searchParams = useSearchParams();
  const values = searchParams.getAll('view');
  const view = resolveOwnerComplaintsTicketsView(values.length === 1 ? values[0] : values);
  return <NavItemComponent {...props} complaintView={view} />;
}

export function OwnerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = typeof window !== 'undefined' ? getSession() : null;
  const { properties, selectedPropertyId, setSelectedPropertyId } = useOwnerPropertyContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isPropertyMenuOpen, setIsPropertyMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const { lang, setLang, t } = useOwnerI18n();
  const [forcePasswordChange, setForcePasswordChange] = useState(user?.mustChangePassword || false);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsProfileMenuOpen(false);
    setIsLogoutModalOpen(true);
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    clearSession();
    router.push('/');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: 'var(--bg-page)' }}>
      <OwnerForcePasswordChangeModal 
        user={user} 
        onSuccess={() => setForcePasswordChange(false)} 
      />
      
      {/* Mobile Header */}
      <div
        className="md:hidden flex items-center justify-between p-3 shrink-0 sticky top-0 z-50 shadow-md"
        style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
      >
        <div className="flex items-center gap-2">
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-white p-1.5 hover:bg-white/20 rounded-lg transition-colors focus:outline-none active:bg-white/30">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-1.5 font-bold text-white">
            <Building className="text-[#F5A623] w-5 h-5" />
            <span className="text-lg">Smart<span style={{ color: '#F5A623' }}>PG</span></span>
          </div>
        </div>
        <div className="flex items-center gap-3 relative">
          <ThemeToggle />
          
          <button 
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-sm shadow-md focus:outline-none ring-2 ring-transparent focus:ring-white/50 active:scale-95 transition-transform"
          >
            {user?.name?.[0]?.toUpperCase() || 'O'}
          </button>

          {/* Mobile Profile Dropdown */}
          {isProfileMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)}></div>
              <div className="absolute right-0 top-full mt-3 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden py-1 animate-in slide-in-from-top-2 fade-in duration-200">
                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-lg font-bold">
                    {user?.name?.[0]?.toUpperCase() || 'O'}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name || 'Owner'}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email || 'owner@example.com'}</p>
                  </div>
                </div>
                
                <div className="py-2">
                  <Link href={OWNER_PROFILE_ROUTES.details} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <User className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> My Profile
                  </Link>
                  <Link href={OWNER_PROFILE_ROUTES.personal} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <FileText className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> Personal Information
                  </Link>
                  <Link href={OWNER_PROFILE_ROUTES.security} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <ShieldCheck className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> Security Settings
                  </Link>
                </div>
                
                <div className="border-t border-gray-200 dark:border-gray-700 py-1.5 bg-gray-50 dark:bg-gray-900/30">
                  <button onClick={handleLogout} className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 hover:text-red-700 dark:hover:text-red-300 font-bold transition-colors">
                    <LogOut className="w-4 h-4 mr-3" /> Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`w-64 flex-col sticky top-0 h-screen shrink-0 z-50 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent ${isMobileMenuOpen ? 'flex absolute left-0 shadow-2xl' : 'hidden md:flex'}`}
       style={{ background: 'var(--bg-sidebar)', borderRight: '1px solid var(--border)' }}>
        {/* Sidebar Header */}
        <div
          className="flex items-center justify-between px-5 py-4 shrink-0 sticky top-0 z-10"
          style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-card/15 rounded-lg flex items-center justify-center border border-white/20">
              <Building className="text-[#F5A623] w-4 h-4" />
            </div>
            <span className="font-bold text-white text-base">Smart<span style={{ color: '#F5A623' }}>PG</span> <span className="font-normal text-white/60 text-xs">Admin</span></span>
          </div>
          <button className="md:hidden text-white/70 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const props = { item, pathname, isMobileMenuOpen, setIsMobileMenuOpen };
            return item.key === 'complaints_maintenance' ? (
              <React.Suspense key={item.key} fallback={<NavItemComponent {...props} />}>
                <ComplaintNavItem {...props} />
              </React.Suspense>
            ) : <NavItemComponent key={item.key} {...props} />;
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Desktop Header */}
        <header
          className="hidden md:flex h-16 items-center px-6 justify-between shrink-0 sticky top-0 z-20 shadow-md"
          style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
        >
          {/* Left Side: Property Selector & Search */}
          <div className="flex items-center gap-4 flex-1">
            {/* Property Selector */}
            <div className="relative" title="Select Property">
              <button 
                onClick={() => setIsPropertyMenuOpen(!isPropertyMenuOpen)}
                className="flex items-center gap-2 bg-card/10 hover:bg-card/20 border border-white/20 rounded-xl px-3 py-2 transition-colors"
              >
                <Building2 className="w-4 h-4 text-[#F5A623]" />
                <span className="text-sm font-semibold text-white truncate max-w-[150px]">
                  {selectedPropertyId === 'all' ? 'My Properties' : properties.find(p => p.id === selectedPropertyId)?.name || 'My Properties'}
                </span>
                <ChevronDown className="w-4 h-4 text-white/70" />
              </button>
              
              {isPropertyMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsPropertyMenuOpen(false)} />
                  <div className="absolute top-full left-0 mt-2 w-56 bg-card rounded-xl shadow-xl border border-border/50 z-20 py-2 overflow-hidden">
                    <div className="px-3 pb-2 mb-2 border-b border-border/50">
                      <p className="text-xs font-bold text-gray-400 uppercase">Select Property</p>
                    </div>
                    <button
                      onClick={() => { setSelectedPropertyId('all'); setIsPropertyMenuOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-secondary hover:bg-page flex items-center justify-between"
                    >
                      My Properties (All)
                      {selectedPropertyId === 'all' && <Check className="w-4 h-4 text-blue-600" />}
                    </button>
                    {properties.map(p => (
                      <button
                        key={p.id}
                        onClick={() => { setSelectedPropertyId(p.id); setIsPropertyMenuOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-secondary hover:bg-page flex items-center justify-between"
                      >
                        {p.name}
                        {selectedPropertyId === p.id && <Check className="w-4 h-4 text-blue-600" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Global Search */}
            <div className="relative max-w-md w-full ml-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-white/50" />
              </div>
              <input
                type="text"
                placeholder="Global Search..."
                className="block w-full pl-10 pr-3 py-2 border border-white/20 rounded-xl leading-5 bg-card/10 text-white placeholder-white/50 focus:outline-none focus:bg-card/20 focus:ring-0 sm:text-sm transition-colors"
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <OwnerNavigationNotificationBell />
            <button className="p-2 text-white/80 hover:text-white hover:bg-card/10 rounded-full transition-colors" title="Messages">
              <MessageSquare className="w-5 h-5" />
            </button>
            
            <button className="flex items-center gap-1.5 bg-[#F5A623] hover:bg-[#E09612] text-white px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ml-2 shadow-sm" title="Quick Add">
              <Plus className="w-4 h-4" />
              <span>Quick Add</span>
            </button>

            <div className="h-6 w-px bg-card/20 mx-1"></div>
            
            <ThemeToggle />

            {/* Profile Dropdown */}
            <div className="relative ml-2" title="User Profile Menu">
              <button 
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 bg-card/10 hover:bg-card/20 border border-white/20 rounded-xl pl-2 pr-3 py-1.5 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-xs font-bold">
                  {user?.name?.[0] || 'O'}
                </div>
                <span className="text-sm font-semibold text-white max-w-[100px] truncate">{user?.name || 'Owner'}</span>
                <ChevronDown className="w-4 h-4 text-white/70" />
              </button>

              {isProfileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsProfileMenuOpen(false)} />
                  <div className="absolute top-full right-0 mt-2 w-64 bg-card rounded-xl shadow-xl border border-border/50 z-20 py-2 overflow-hidden">
                    <div className="px-4 py-3 border-b border-border/50 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-lg font-bold">
                        {user?.name?.[0] || 'O'}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-primary">{user?.name || 'Owner'}</p>
                        <p className="text-xs text-[var(--text-disabled)]">{user?.email || 'owner@example.com'}</p>
                      </div>
                    </div>
                    
                    <div className="py-2">
                      <Link href={OWNER_PROFILE_ROUTES.details} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <User className="w-4 h-4 mr-3 text-gray-400" /> My Profile
                      </Link>
                      <Link href={OWNER_PROFILE_ROUTES.personal} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <FileText className="w-4 h-4 mr-3 text-gray-400" /> Personal Information
                      </Link>
                      <Link href={OWNER_PROFILE_ROUTES.security} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <ShieldCheck className="w-4 h-4 mr-3 text-gray-400" /> Security (2FA/Password)
                      </Link>
                      <Link href={OWNER_PROFILE_ROUTES.sessions} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <HistoryIcon className="w-4 h-4 mr-3 text-gray-400" /> Active Sessions
                      </Link>
                    </div>
                    
                    <div className="border-t border-border/50 py-2">
                      <button onClick={handleLogout} className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium">
                        <LogOut className="w-4 h-4 mr-3" /> Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>
        
        <div className="flex-1 p-4 md:p-6 overflow-x-hidden overflow-y-auto" style={{ color: 'var(--text-primary)' }}>
          {children}
        </div>
      </main>

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
}
