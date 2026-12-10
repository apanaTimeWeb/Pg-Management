// @ts-nocheck
/**
 * Owner Module — Comprehensive Mock Data Seed
 * 
 * DATA FLOW: This file seeds localStorage with rich demo data on every owner 
 * page load when no data exists (detected via spg_owner_seeded key).
 * 
 * All IDs are stable so cross-collection references work correctly.
 * Owner ID: 'owner_demo_1'
 * Properties: 'prop_1' (Sunrise PG - Boys), 'prop_2' (Moonlight PG - Girls)
 */

const OWNER_SEED_KEY = 'spg_owner_demo_seeded_v4';

const PROP_1_ID = 'prop_1';
const PROP_2_ID = 'prop_2';

import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { createOwnerInventoryItemsSeedRecords } from '@/app/frontend_owner/owner_inventory/inventory_items/owner_inventory_items_mocks/fixtures/OwnerInventoryItemsSeedFixtures';
import { createOwnerSubscriptionPlansSeedRecords } from '@/app/frontend_owner/owner_subscription/subscription_plans/owner_subscription_plans_mocks/fixtures/OwnerSubscriptionPlansSeedFixtures';
import { createOwnerSecurityDepositRecordsSeedRecords } from '@/app/frontend_owner/owner_security_deposit/security_deposit_records/owner_security_deposit_records_mocks/fixtures/OwnerSecurityDepositRecordsSeedFixtures';
import { createOwnerMaintenanceContractsSeedRecords } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_mocks/fixtures/OwnerMaintenanceContractsSeedFixtures';
import { createOwnerMaintenancePreventiveSeedRecords } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_mocks/fixtures/OwnerMaintenancePreventiveSeedFixtures';
import { createOwnerComplaintsTicketsSeedRecords } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_mocks/fixtures/OwnerComplaintsTicketsSeedFixtures';
import { createOwnerCrmEnquiriesSeedRecords } from '@/app/frontend_owner/owner_crm/crm_enquiries/owner_crm_enquiries_mocks/fixtures/OwnerCrmEnquiriesSeedFixtures';
import { createOwnerNoticesAnnouncementsSeedRecords } from '@/app/frontend_owner/owner_notices/notices_announcements/owner_notices_announcements_mocks/fixtures/OwnerNoticesAnnouncementsSeedFixtures';
import { createOwnerAttendanceRecordsSeedRecords } from '@/app/frontend_owner/owner_attendance/attendance_records/owner_attendance_records_mocks/fixtures/OwnerAttendanceRecordsSeedFixtures';
import { createOwnerBillingRentInvoicesSeedRecords } from '@/app/frontend_owner/owner_billing/billing_rent/owner_billing_rent_mocks/fixtures/OwnerBillingRentInvoicesSeedFixtures';
import { createOwnerBillingRentPaymentsSeedRecords } from '@/app/frontend_owner/owner_billing/billing_rent/owner_billing_rent_mocks/fixtures/OwnerBillingRentPaymentsSeedFixtures';
import { createOwnerAccountingTransactionsExpensesSeedRecords } from '@/app/frontend_owner/owner_accounting/accounting_transactions/owner_accounting_transactions_mocks/fixtures/OwnerAccountingTransactionsExpensesSeedFixtures';
import { createOwnerPropertiesDirectorySeedRecords } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_mocks/fixtures/OwnerPropertiesDirectorySeedFixtures';
import { createOwnerRoomsDirectorySeedRecords } from '@/app/frontend_owner/owner_rooms/rooms_directory/owner_rooms_directory_mocks/fixtures/OwnerRoomsDirectorySeedFixtures';
import { createOwnerBedsDirectorySeedRecords } from '@/app/frontend_owner/owner_beds/beds_directory/owner_beds_directory_mocks/fixtures/OwnerBedsDirectorySeedFixtures';
import { createOwnerStudentsDirectorySeedRecords } from '@/app/frontend_owner/owner_students/students_directory/owner_students_directory_mocks/fixtures/OwnerStudentsDirectorySeedFixtures';
import { createOwnerStaffDirectorySeedRecords } from '@/app/frontend_owner/owner_staff/staff_directory/owner_staff_directory_mocks/fixtures/OwnerStaffDirectorySeedFixtures';

function seedIfNeeded(): void {
  const currentSession = getSession();
  const OWNER_ID = currentSession && currentSession.role === 'owner' ? currentSession.id : 'owner_demo_1';

  if (typeof window === 'undefined') return;
  
  // Check if properties for THIS owner already exist
  const existingProps = localStorage.getItem('spg_properties');
  if (existingProps) {
    try {
      const props = JSON.parse(existingProps);
      if (Array.isArray(props) && props.some((p: any) => p.ownerId === OWNER_ID)) return;
    } catch (_) {}
  }
  
  const isSeeded = localStorage.getItem(OWNER_SEED_KEY);
  if (isSeeded) {
    // Clear old stale seed for different owner
    localStorage.removeItem(OWNER_SEED_KEY);
  }

  const now = new Date().toISOString();
  const thisMonth = now.slice(0, 7);

  // ─────────────────────────────────────────────────
  // 1. SESSION — Auto-login as owner
  // ─────────────────────────────────────────────────
  if (!currentSession || currentSession.role !== 'owner') {
    const session = {
      id: OWNER_ID,
      role: 'owner',
      name: 'Satya Prakash',
      email: 'owner@gmail.com',
      mustChangePassword: false,
    };
    localStorage.setItem('spg_current_session', JSON.stringify(session));
  }

  // ─────────────────────────────────────────────────
  // 2. PROPERTIES
  // ─────────────────────────────────────────────────
  const properties = createOwnerPropertiesDirectorySeedRecords(PROP_1_ID, PROP_2_ID, OWNER_ID, now);
  localStorage.setItem('spg_properties', JSON.stringify(properties));

  // ─────────────────────────────────────────────────
  // 3. ROOMS
  // ─────────────────────────────────────────────────
  const rooms = createOwnerRoomsDirectorySeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_rooms', JSON.stringify(rooms));

  // ─────────────────────────────────────────────────
  // 4. BEDS
  // ─────────────────────────────────────────────────
  const beds = createOwnerBedsDirectorySeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_beds', JSON.stringify(beds));

  // ─────────────────────────────────────────────────
  // 5. USERS (students + owner user record)
  // ─────────────────────────────────────────────────
  const owners = [
    { id: OWNER_ID, userId: OWNER_ID, name: currentSession?.name || 'Satya Prakash', email: currentSession?.email || 'owner@gmail.com', phone: '9876543210', companyName: 'SmartPG', planId: 'p2', createdAt: now, updatedAt: now, isDeleted: false }
  ];
  localStorage.setItem('spg_owners', JSON.stringify(owners));

  const users = [
    { id: OWNER_ID, role: 'owner', name: 'Satya Prakash', email: 'owner@gmail.com', phone: '9876543210', password: 'Owner3@123', status: 'Active', ownerId: OWNER_ID, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'student_1', role: 'student', name: 'Arjun Mehta', email: 'arjun@example.com', phone: '9001234501', password: 'pass123', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: '2024-01-01T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_2', role: 'student', name: 'Rohit Verma', email: 'rohit@example.com', phone: '9001234502', password: 'pass123', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: '2024-01-15T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_3', role: 'student', name: 'Karthik Nair', email: 'karthik@example.com', phone: '9001234503', password: 'pass123', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: '2024-02-01T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_4', role: 'student', name: 'Vivek Sharma', email: 'vivek@example.com', phone: '9001234504', password: 'pass123', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: '2024-02-10T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_5', role: 'student', name: 'Anand Patel', email: 'anand@example.com', phone: '9001234505', password: 'pass123', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: '2024-02-20T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_6', role: 'student', name: 'Saurabh Jain', email: 'saurabh@example.com', phone: '9001234506', password: 'pass123', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: '2024-03-01T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_7', role: 'student', name: 'Pradeep Kumar', email: 'pradeep@example.com', phone: '9001234507', password: 'pass123', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: '2024-03-05T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_8', role: 'student', name: 'Anjali Singh', email: 'anjali@example.com', phone: '9001234508', password: 'pass123', status: 'Active', propertyId: PROP_2_ID, ownerId: OWNER_ID, createdAt: '2024-01-20T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_9', role: 'student', name: 'Priya Sharma', email: 'priyaS@example.com', phone: '9001234509', password: 'pass123', status: 'Active', propertyId: PROP_2_ID, ownerId: OWNER_ID, createdAt: '2024-02-05T00:00:00Z', updatedAt: now, isDeleted: false },
    { id: 'student_10', role: 'student', name: 'Kavya Reddy', email: 'kavya@example.com', phone: '9001234510', password: 'pass123', status: 'Active', propertyId: PROP_2_ID, ownerId: OWNER_ID, createdAt: '2024-02-25T00:00:00Z', updatedAt: now, isDeleted: false },
  ];
  localStorage.setItem('spg_users', JSON.stringify(users));

  // ─────────────────────────────────────────────────
  // 6. STUDENTS (profile records)
  // ─────────────────────────────────────────────────
  const students = createOwnerStudentsDirectorySeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_students', JSON.stringify(students));

  // ─────────────────────────────────────────────────
  // 7. STAFF
  // ─────────────────────────────────────────────────
  const staff = createOwnerStaffDirectorySeedRecords(PROP_1_ID, PROP_2_ID, OWNER_ID, now);
  localStorage.setItem('spg_staff', JSON.stringify(staff));

  // ─────────────────────────────────────────────────
  // 8. INVOICES (current month rent bills)
  // ─────────────────────────────────────────────────
  const invoices = createOwnerBillingRentInvoicesSeedRecords(PROP_1_ID, PROP_2_ID, thisMonth, now);
  localStorage.setItem('spg_invoices', JSON.stringify(invoices));

  // ─────────────────────────────────────────────────
  // 9. PAYMENTS
  // ─────────────────────────────────────────────────
  const payments = createOwnerBillingRentPaymentsSeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_payments', JSON.stringify(payments));

  // ─────────────────────────────────────────────────
  // 10. EXPENSES
  // ─────────────────────────────────────────────────
  const expenses = createOwnerAccountingTransactionsExpensesSeedRecords(PROP_1_ID, PROP_2_ID, thisMonth, now);
  localStorage.setItem('spg_expenses', JSON.stringify(expenses));

  // ─────────────────────────────────────────────────
  // 11. COMPLAINTS
  // ─────────────────────────────────────────────────
  const complaints = createOwnerComplaintsTicketsSeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_complaints', JSON.stringify(complaints));

  // ─────────────────────────────────────────────────
  // 12. ENQUIRIES
  // ─────────────────────────────────────────────────
  const enquiries = createOwnerCrmEnquiriesSeedRecords(PROP_1_ID, PROP_2_ID, thisMonth, now);
  localStorage.setItem('spg_enquiries', JSON.stringify(enquiries));

  // ─────────────────────────────────────────────────
  // 13. NOTICES
  // ─────────────────────────────────────────────────
  const notices = createOwnerNoticesAnnouncementsSeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_notices', JSON.stringify(notices));

  // ─────────────────────────────────────────────────
  // 14. ATTENDANCE (staff)
  // ─────────────────────────────────────────────────
  const attendance = createOwnerAttendanceRecordsSeedRecords(PROP_1_ID, PROP_2_ID, thisMonth, now);
  localStorage.setItem('spg_staff_attendance', JSON.stringify(attendance));

  // ─────────────────────────────────────────────────
  // 15. INVENTORY
  // ─────────────────────────────────────────────────
  const inventory = createOwnerInventoryItemsSeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_inventory', JSON.stringify(inventory));

  // ─────────────────────────────────────────────────
  // 16. SUBSCRIPTION
  // ─────────────────────────────────────────────────
  const subscription = createOwnerSubscriptionPlansSeedRecords(OWNER_ID, now);
  localStorage.setItem('spg_subscriptions', JSON.stringify(subscription));

  // ─────────────────────────────────────────────────
  // 17. SECURITY DEPOSITS
  // ─────────────────────────────────────────────────
  const deposits = createOwnerSecurityDepositRecordsSeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_deposits', JSON.stringify(deposits));

  // ─────────────────────────────────────────────────
  // 18. AMC CONTRACTS
  // ─────────────────────────────────────────────────
  const amcContracts = createOwnerMaintenanceContractsSeedRecords(PROP_1_ID, PROP_2_ID, now);
  localStorage.setItem('spg_amc_contracts', JSON.stringify(amcContracts));

  // ─────────────────────────────────────────────────
  // 19. PREVENTIVE MAINTENANCE SCHEDULE
  // ─────────────────────────────────────────────────
  const preventiveSchedule = createOwnerMaintenancePreventiveSeedRecords(PROP_1_ID, thisMonth, now);
  localStorage.setItem('spg_preventive_schedule', JSON.stringify(preventiveSchedule));

  // ─────────────────────────────────────────────────
  // MARK SEEDED
  // ─────────────────────────────────────────────────
  localStorage.setItem(OWNER_SEED_KEY, 'true');
}

export { seedIfNeeded, PROP_1_ID, PROP_2_ID };
