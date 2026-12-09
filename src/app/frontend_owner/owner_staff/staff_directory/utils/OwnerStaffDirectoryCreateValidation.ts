import type { StaffPermissions } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';
import type { OwnerStaffDirectoryCreateForm, OwnerStaffDirectoryFieldErrors, OwnerStaffDirectoryCreateRole, OwnerStaffDirectoryCreateValidation, OwnerStaffDirectoryPropertyOption } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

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

/** Compare only known fields, treating assignment order as irrelevant. */
export function isOwnerStaffDirectoryFormDirty(form: OwnerStaffDirectoryCreateForm, initial: OwnerStaffDirectoryCreateForm): boolean {
  return form.name !== initial.name || form.email !== initial.email || form.phone !== initial.phone ||
    form.password !== initial.password || form.roleType !== initial.roleType || form.salary !== initial.salary ||
    form.joinDate !== initial.joinDate || form.shift !== initial.shift ||
    JSON.stringify([...form.assignedPropertyIds].sort()) !== JSON.stringify([...initial.assignedPropertyIds].sort()) ||
    (Object.keys(initial.permissions) as (keyof StaffPermissions)[]).some(key => form.permissions[key] !== initial.permissions[key]);
}

/** UI validation for the existing demo DTO. The service validates actor and property membership independently. */
export function validateOwnerStaffDirectoryCreate(form: OwnerStaffDirectoryCreateForm, ownerId: string, properties: readonly OwnerStaffDirectoryPropertyOption[]): OwnerStaffDirectoryCreateValidation {
  const fieldErrors: OwnerStaffDirectoryFieldErrors = {};
  if (!ownerId) return { ok: false, message: 'Owner access required.', fieldErrors };
  if (form.roleType !== 'manager' && form.roleType !== 'cook') fieldErrors.roleType = 'Invalid staff role.';
  if (!form.name.trim()) fieldErrors.name = 'Name is required.';
  if (!form.phone.trim()) fieldErrors.phone = 'Phone is required.';
  const email = form.email.trim();
  if (!/^[^\s@]+@[^\s@]+$/.test(email)) fieldErrors.email = 'Enter a valid login email.';
  if (form.password.trim().length < 6) fieldErrors.password = 'Enter a temporary password of at least 6 characters.';
  const owned = new Set(properties.filter(p => p.ownerId === ownerId && !p.isDeleted).map(p => p.id));
  const assignedPropertyIds = [...new Set(form.assignedPropertyIds)];
  if (!assignedPropertyIds.length) fieldErrors.assignedPropertyIds = 'Please assign at least one property to this staff member.';
  else if (assignedPropertyIds.some(id => !owned.has(id))) fieldErrors.assignedPropertyIds = 'Invalid property assignment.';
  const salary = form.salary;
  if (typeof salary !== 'number' || !Number.isSafeInteger(salary) || salary < 0) fieldErrors.salary = 'Enter a non-negative whole-number salary.';
  const date = new Date(form.joinDate + 'T00:00:00.000Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(form.joinDate) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== form.joinDate) fieldErrors.joinDate = 'Enter a valid joining date.';
  if (!['Morning', 'Evening', 'Night', 'Flexible'].includes(form.shift)) fieldErrors.shift = 'Select a valid working shift.';
  const message = Object.values(fieldErrors)[0];
  if (message || typeof salary !== 'number') return { ok: false, message: message ?? 'Invalid salary.', fieldErrors };
  return { ok: true, data: { ...form, email, assignedPropertyIds, salary,
    permissions: form.roleType === 'manager' ? form.permissions : emptyOwnerStaffDirectoryPermissions() } };
}
