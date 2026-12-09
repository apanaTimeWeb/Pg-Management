import type { StaffPermissions } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';
import type { OwnerStaffDirectoryCreateForm, OwnerStaffDirectoryCreateRole, OwnerStaffDirectoryCreateValidation, OwnerStaffDirectoryPropertyOption } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

export function emptyOwnerStaffDirectoryPermissions(): StaffPermissions {
  return { canEditRent: false, canAddExpense: false, canOnboardStudent: false, canBroadcast: false, canCollectCash: false };
}

export function initialOwnerStaffDirectoryForm(): OwnerStaffDirectoryCreateForm {
  return { name: '', email: '', phone: '', password: '', roleType: 'manager', assignedPropertyIds: [], salary: 15000,
    joinDate: new Date().toISOString().slice(0, 10), shift: 'Flexible', permissions: emptyOwnerStaffDirectoryPermissions() };
}

export function changeOwnerStaffDirectoryRole(form: OwnerStaffDirectoryCreateForm, roleType: OwnerStaffDirectoryCreateRole): OwnerStaffDirectoryCreateForm {
  return { ...form, roleType, permissions: roleType === form.roleType ? form.permissions : emptyOwnerStaffDirectoryPermissions() };
}

/** UI validation for the existing demo DTO. The service still validates actor and property membership independently. */
export function validateOwnerStaffDirectoryCreate(form: OwnerStaffDirectoryCreateForm, ownerId: string, properties: readonly OwnerStaffDirectoryPropertyOption[]): OwnerStaffDirectoryCreateValidation {
  const fail = (message: string): OwnerStaffDirectoryCreateValidation => ({ ok: false, message });
  if (!ownerId) return fail('Owner access required.');
  if (form.roleType !== 'manager' && form.roleType !== 'cook') return fail('Invalid staff role.');
  if (!form.name.trim() || !form.phone.trim()) return fail('Name and phone are required.');
  const email = form.email.trim();
  if (!/^[^\s@]+@[^\s@]+$/.test(email)) return fail('Enter a valid login email.');
  if (form.password.trim().length < 6) return fail('Enter a temporary password of at least 6 characters.');
  if (!form.assignedPropertyIds.length) return fail('Please assign at least one property to this staff member.');
  const owned = new Set(properties.filter(p => p.ownerId === ownerId && !p.isDeleted).map(p => p.id));
  const assignedPropertyIds = [...new Set(form.assignedPropertyIds)];
  if (assignedPropertyIds.some(id => !owned.has(id))) return fail('Invalid property assignment.');
  if (typeof form.salary !== 'number' || !Number.isSafeInteger(form.salary) || form.salary < 0) return fail('Enter a non-negative whole-number salary.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(form.joinDate)) return fail('Enter a valid joining date.');
  const date = new Date(form.joinDate + 'T00:00:00.000Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== form.joinDate) return fail('Enter a valid joining date.');
  if (!['Morning', 'Evening', 'Night', 'Flexible'].includes(form.shift)) return fail('Select a valid working shift.');
  return { ok: true, data: { ...form, email, assignedPropertyIds, salary: form.salary,
    permissions: form.roleType === 'manager' ? form.permissions : emptyOwnerStaffDirectoryPermissions() } };
}
