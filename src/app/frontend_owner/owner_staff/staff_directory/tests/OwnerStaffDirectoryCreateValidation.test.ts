import { describe, expect, it } from 'vitest';
import { changeOwnerStaffDirectoryRole, initialOwnerStaffDirectoryForm, isOwnerStaffDirectoryFormDirty, validateOwnerStaffDirectoryCreate } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryCreateValidation';
import type { OwnerStaffDirectoryCreateForm, OwnerStaffDirectoryPropertyOption } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

const properties: OwnerStaffDirectoryPropertyOption[] = [
  { id: 'p1', ownerId: 'a', name: 'Fixture A', address: 'Fixture address' },
  { id: 'p2', ownerId: 'b', name: 'Fixture B', address: 'Fixture address' },
  { id: 'p3', ownerId: 'a', name: 'Deleted fixture', address: 'Fixture address', isDeleted: true },
];
const valid = (): OwnerStaffDirectoryCreateForm => ({
  ...initialOwnerStaffDirectoryForm(), name: 'Synthetic Fixture', phone: '0000000000',
  email: 'fixture@example.test', password: 'fixture-only-password',
  assignedPropertyIds: ['p1'], joinDate: '2024-02-29',
});
const validate = (patch: Partial<OwnerStaffDirectoryCreateForm> = {}, owner = 'a') =>
  validateOwnerStaffDirectoryCreate({ ...valid(), ...patch }, owner, properties);

describe('Owner Staff creation validation', () => {
  it('preserves default role, salary, shift and independent denied permission objects', () => {
    const form = initialOwnerStaffDirectoryForm();
    expect(form).toMatchObject({ roleType: 'manager', salary: 15000, shift: 'Flexible', password: '' });
    expect(Object.values(form.permissions).every(value => !value)).toBe(true);
    expect(form.permissions).not.toBe(initialOwnerStaffDirectoryForm().permissions);
  });

  it('accepts a valid manager and normalizes email and duplicate property IDs', () => {
    const result = validate({ email: ' fixture@example.test ', assignedPropertyIds: ['p1', 'p1'] });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toMatchObject({ email: 'fixture@example.test', assignedPropertyIds: ['p1'], roleType: 'manager' });
  });

  it('rejects missing owner, blank identity fields, malformed email and short password', () => {
    expect(validate({}, '').ok).toBe(false);
    for (const patch of [{ name: ' ' }, { phone: ' ' }, { email: 'bad' }, { email: 'a@@b' }, { password: 'short' }, { password: '      ' }]) {
      expect(validate(patch).ok).toBe(false);
    }
  });

  it('rejects empty, foreign, deleted and unknown property assignments', () => {
    for (const assignedPropertyIds of [[], ['p2'], ['p1', 'p3'], ['missing']]) {
      expect(validate({ assignedPropertyIds }).ok).toBe(false);
    }
  });

  it('rejects missing, fractional, negative and nonfinite salary without coercing blank to zero', () => {
    for (const salary of ['', -1, 1.5, Infinity, NaN, Number.MAX_SAFE_INTEGER + 1] as const) {
      expect(validate({ salary }).ok).toBe(false);
    }
    expect(validate({ salary: 0 }).ok).toBe(true);
  });

  it('rejects impossible calendar dates and retains valid leap dates', () => {
    for (const joinDate of ['', '2025-02-29', '2024-02-30', '2026-13-01', '2026-1-1']) {
      expect(validate({ joinDate }).ok).toBe(false);
    }
    expect(validate().ok).toBe(true);
  });

  it('clears manager permissions across a role switch and preserves same-role state', () => {
    const manager = valid();
    manager.permissions.canCollectCash = true;
    expect(changeOwnerStaffDirectoryRole(manager, 'manager').permissions.canCollectCash).toBe(true);
    const cook = changeOwnerStaffDirectoryRole(manager, 'cook');
    expect(Object.values(cook.permissions).every(value => !value)).toBe(true);
    expect(Object.values(changeOwnerStaffDirectoryRole(cook, 'manager').permissions).every(value => !value)).toBe(true);
  });

  it('strips manager permissions from cook submission even with stale form state', () => {
    const permissions = { ...valid().permissions, canCollectCash: true };
    const result = validate({ roleType: 'cook', permissions });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.permissions).toEqual({ canEditRent: false, canAddExpense: false, canOnboardStudent: false, canBroadcast: false, canCollectCash: false });
  });
});

describe('Field errors and dirty state', () => {
  it('collects all missing fields together without echoing entered credentials', () => {
    const result = validateOwnerStaffDirectoryCreate(initialOwnerStaffDirectoryForm(), 'a', properties);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.fieldErrors)).toEqual(['name', 'phone', 'email', 'password', 'assignedPropertyIds']);
  });
  it('tracks actual changes without depending on assignment order', () => {
    const baseline = { ...valid(), assignedPropertyIds: ['p1', 'p2'] };
    expect(isOwnerStaffDirectoryFormDirty({ ...baseline, assignedPropertyIds: ['p2', 'p1'] }, baseline)).toBe(false);
    expect(isOwnerStaffDirectoryFormDirty({ ...baseline, password: 'different-fixture' }, baseline)).toBe(true);
    expect(isOwnerStaffDirectoryFormDirty({ ...baseline, permissions: { ...baseline.permissions, canEditRent: true } }, baseline)).toBe(true);
  });
});
