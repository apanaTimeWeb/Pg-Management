import type { OwnerStaffDirectorySampleRow, OwnerStaffDirectorySampleView, TeamMember } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';
import { nextSampleStaffId } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryDisplay';

/** Existing synthetic sample view records. Never used by the service-backed directory. */
export function createOwnerStaffDirectorySampleRows(): OwnerStaffDirectorySampleRow[] {
  return [
    { id: 'EMP-101', name: 'Ramesh Singh', role: 'Property Manager', phone: '+91 9876543210', property: 'PG Varanasi Main', salary: 25000, status: 'Active' },
    { id: 'EMP-102', name: 'Sneha Pandey', role: 'Property Manager', phone: '+91 9123456789', property: 'PG Lanka Branch', salary: 22000, status: 'Active' },
    { id: 'EMP-201', name: 'Raju Chacha', role: 'Head Cook', phone: '+91 9988776655', property: 'PG Varanasi Main', salary: 18000, status: 'Active' },
    { id: 'EMP-202', name: 'Bheem Kumar', role: 'Cook', phone: '+91 8877665544', property: 'PG Lanka Branch', salary: 15000, status: 'On Leave' },
  ];
}

export function createOwnerStaffDirectorySampleRow(rows: readonly OwnerStaffDirectorySampleRow[], view: OwnerStaffDirectorySampleView): OwnerStaffDirectorySampleRow {
  return {
    id: nextSampleStaffId(rows), name: view === 'all' ? 'New Employee' : view === 'managers' ? 'New Manager' : 'New Cook',
    role: view === 'cooks' ? 'Cook' : 'Property Manager', phone: '+91 0000000000', property: 'PG Branch',
    salary: view === 'cooks' ? 15000 : 20000, status: 'Active',
  };
}

/** Read-only preview record, isolated from host storage and account creation. */
export function createOwnerStaffDirectoryPreviewMember(): TeamMember {
  return {
    user: { id: 'fixture-user', name: 'Synthetic Staff', email: 'staff@example.test', phone: '0000000000', assignedPropertyIds: ['fixture-property'] },
    profile: { staffType: 'manager', salary: 15000, joinDate: '2024-02-29', shift: 'Flexible',
      permissions: { canEditRent: true, canAddExpense: false, canOnboardStudent: false, canBroadcast: false, canCollectCash: false } },
  };
}
