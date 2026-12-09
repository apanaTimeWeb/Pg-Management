import { beforeEach, describe, expect, it, vi } from 'vitest';
import { teamApi, getActiveTeamOwnerId } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';
import type { CreateStaffDto } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';
import { STORAGE_KEYS } from '@/lib/storage/keys';

const fixture = vi.hoisted(() => ({
  session: null as null | { id: string; role: string; mustChangePassword?: boolean },
  rows: new Map<string, Record<string, unknown>[]>(),
  seq: 0,
}));
vi.mock('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession', () => ({
  getSession: () => fixture.session,
}));
vi.mock('@/lib/utils/id', () => ({ createId: (prefix: string) => prefix + '_' + ++fixture.seq }));
vi.mock('@/lib/storage/db', () => ({
  db: {
    getAll: (key: string) => structuredClone(fixture.rows.get(key) ?? []),
    getById: (key: string, id: string) => structuredClone(fixture.rows.get(key)?.find(row => row.id === id) ?? null),
    insert: (key: string, row: Record<string, unknown>) => {
      fixture.rows.set(key, [...(fixture.rows.get(key) ?? []), structuredClone(row)]);
      return row;
    },
  },
}));

const permissions = { canEditRent: true, canAddExpense: true, canOnboardStudent: true, canBroadcast: true, canCollectCash: true };
const dto: CreateStaffDto = {
  name: 'Synthetic Fixture', email: 'new@example.test', phone: '0000000000',
  password: 'fixture-only-pass', roleType: 'manager', assignedPropertyIds: ['p1'],
  salary: 1000, joinDate: '2026-01-01', shift: 'Flexible', permissions,
};
function rejectWithoutWrites(patch: Partial<CreateStaffDto>, actor = 'a') {
  const before = JSON.stringify([...fixture.rows]);
  expect(() => teamApi.createTeamMember({ ...dto, ...patch }, actor)).toThrow();
  expect(JSON.stringify([...fixture.rows])).toBe(before);
}
beforeEach(() => {
  fixture.session = { id: 'a', role: 'owner' };
  fixture.seq = 0;
  fixture.rows.clear();
  fixture.rows.set(STORAGE_KEYS.USERS, [
    { id: 'a', role: 'owner', status: 'Active' },
    { id: 'b', role: 'owner', status: 'Active' },
    { id: 'u1', role: 'staff', ownerId: 'a', name: 'Own', email: 'own@example.test', password: 'fixture-only' },
    { id: 'u2', role: 'staff', ownerId: 'b', name: 'Foreign' },
    { id: 'u3', role: 'staff', ownerId: 'b', name: 'Mismatch' },
    { id: 'u4', role: 'staff', ownerId: 'a', name: 'Deleted', isDeleted: true },
    { id: 'u5', role: 'staff', ownerId: 'a', name: 'Deleted profile' },
  ]);
  fixture.rows.set(STORAGE_KEYS.STAFF, [
    { id: 's1', userId: 'u1', ownerId: 'a' },
    { id: 's2', userId: 'u2', ownerId: 'b' },
    { id: 's3', userId: 'u3', ownerId: 'a' },
    { id: 's4', userId: 'u4', ownerId: 'a' },
    { id: 's5', userId: 'u5', ownerId: 'a', isDeleted: true },
  ]);
  fixture.rows.set(STORAGE_KEYS.PROPERTIES, [
    { id: 'p1', ownerId: 'a' }, { id: 'p2', ownerId: 'b' }, { id: 'p3', ownerId: 'a', isDeleted: true },
  ]);
  fixture.rows.set(STORAGE_KEYS.AUDIT_LOGS, []);
});

describe('Owner Staff browser-store defensive checks (not server authorization)', () => {
  it('permits an active matching owner and redacts returned passwords', () => {
    expect(getActiveTeamOwnerId()).toBe('a');
    expect(teamApi.listByOwner('a').map(m => m.user.id)).toEqual(['u1']);
    expect(teamApi.getTeamMemberById('u1')?.user).not.toHaveProperty('password');
    expect(teamApi.getStaffProfileByUserId('u1')?.id).toBe('s1');
  });
  it('denies anonymous, non-owner and missing-owner sessions', () => {
    for (const session of [null, { id: 'a', role: 'staff' }, { id: 'missing', role: 'owner' }]) {
      fixture.session = session;
      expect(teamApi.listByOwner('a')).toEqual([]);
      expect(teamApi.getTeamMemberById('u1')).toBeNull();
      rejectWithoutWrites({});
    }
  });
  it('denies inactive, deleted and password-change-required owners', () => {
    const rows = fixture.rows.get(STORAGE_KEYS.USERS)!;
    for (const patch of [{ status: 'Suspended' }, { isDeleted: true }, { mustChangePassword: true }, { role: 'staff' }]) {
      rows[0] = { id: 'a', role: 'owner', status: 'Active', ...patch };
      expect(getActiveTeamOwnerId()).toBeNull();
      rejectWithoutWrites({});
    }
  });
  it('denies foreign and inconsistent or deleted records', () => {
    expect(teamApi.listByOwner('b')).toEqual([]);
    for (const id of ['u2', 'u3', 'u4', 'u5', 'missing']) {
      expect(teamApi.getTeamMemberById(id)).toBeNull();
      expect(teamApi.getStaffProfileByUserId(id)).toBeNull();
    }
    rejectWithoutWrites({}, 'b');
  });
  it('rechecks scope after owner switch', () => {
    fixture.session = { id: 'b', role: 'owner' };
    expect(teamApi.getTeamMemberById('u1')).toBeNull();
    expect(teamApi.getTeamMemberById('u2')?.profile.id).toBe('s2');
  });
  it('rejects empty, foreign, deleted and unknown assignments before writes', () => {
    for (const ids of [[], ['p2'], ['p1', 'p3'], ['missing']]) rejectWithoutWrites({ assignedPropertyIds: ids });
  });
  it('rejects missing, blank and short passwords before writes', () => {
    for (const password of [undefined, '      ', 'short']) rejectWithoutWrites({ password });
  });
  it('rejects duplicate normalized email and blank identity fields', () => {
    rejectWithoutWrites({ email: ' OWN@EXAMPLE.TEST ' });
    rejectWithoutWrites({ name: ' ' });
    rejectWithoutWrites({ phone: ' ' });
  });
  it('preserves valid manager creation, scoped assignments and audit event', () => {
    const result = teamApi.createTeamMember({ ...dto, assignedPropertyIds: ['p1', 'p1'] }, 'a');
    expect(result.user).toMatchObject({ ownerId: 'a', role: 'manager', mustChangePassword: true, assignedPropertyIds: ['p1'] });
    expect(result.user).not.toHaveProperty('password');
    expect(result.profile.permissions).toEqual(permissions);
    expect(fixture.rows.get(STORAGE_KEYS.AUDIT_LOGS)).toHaveLength(1);
  });
  it('clears all manager permissions for cook, guard and cleaner', () => {
    for (const roleType of ['cook', 'guard', 'cleaner'] as const) {
      const result = teamApi.createTeamMember({ ...dto, roleType, email: roleType + '@example.test' }, 'a');
      expect(result.user.role).toBe('staff');
      expect(Object.values(result.profile.permissions)).toEqual([false, false, false, false, false]);
    }
  });
  it('rejects unsupported staff roles and ignores unrecognized permissions', () => {
    rejectWithoutWrites({ roleType: 'owner' as CreateStaffDto['roleType'] });
    const result = teamApi.createTeamMember({ ...dto, permissions: { ...permissions, extra: true } as CreateStaffDto['permissions'] }, 'a');
    expect(result.profile.permissions).not.toHaveProperty('extra');
  });
});
