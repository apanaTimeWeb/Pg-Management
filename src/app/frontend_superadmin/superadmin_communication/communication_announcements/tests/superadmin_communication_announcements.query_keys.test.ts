import { describe, expect, it } from 'vitest';
import { SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_QUERY_KEYS as keys } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/api/superadmin_communication_announcements.query_keys';

describe('superadmin_communication_announcements reserved query keys', () => {
  const scope = { tenantId: 'tenant-a', userId: 'user-a' };
  it('separates module, tenant, branch, user and resource identity', () => {
    expect(keys.all(scope)).toEqual(['superadmin_communication_announcements', 'tenant-a', null, 'user-a']);
    expect(keys.all({ ...scope, tenantId: 'tenant-b' })).not.toEqual(keys.all(scope));
    expect(keys.all({ ...scope, userId: 'user-b' })).not.toEqual(keys.all(scope));
    expect(keys.all({ ...scope, branchId: 'all' })).not.toEqual(keys.all(scope));
    expect(keys.detail(scope, 'a')).not.toEqual(keys.detail(scope, 'b'));
    expect(keys.detail(scope, 'a').slice(0, -1)).toEqual(keys.details(scope));
  });
  it('rejects missing identities and snapshots finite scalar filters', () => {
    expect(() => keys.all({ ...scope, tenantId: ' ' })).toThrow();
    expect(() => keys.all({ ...scope, userId: '' })).toThrow();
    expect(() => keys.all({ ...scope, branchId: '' })).toThrow();
    expect(() => keys.detail(scope, '')).toThrow();
    expect(() => keys.list(scope, { page: Infinity })).toThrow();
    const filters = { page: 1 };
    const key = keys.list(scope, filters);
    filters.page = 2;
    expect(key).toEqual([...keys.lists(scope), { page: 1 }]);
    expect(Object.isFrozen(key[key.length - 1])).toBe(true);
  });
  it('rejects non-record filters and keys omitted by JSON serialization', () => {
    type Filters = Parameters<typeof keys.list>[1];
    for (const value of [null, [], new Date(), { [Symbol('hidden')]: 1 }, Object.defineProperty({}, 'hidden', { value: 1 })]) {
      expect(() => keys.list(scope, value as unknown as Filters)).toThrow('Invalid query key filter record.');
    }
    const getter = Object.defineProperty({}, 'page', { enumerable: true, get: () => { throw new Error('getter must not execute'); } });
    expect(() => keys.list(scope, getter as Filters)).toThrow('Invalid query key filter record.');
    expect(() => keys.list(scope, JSON.parse('{"__proto__":1}') as Filters)).toThrow('Invalid query key filter record.');
    expect(keys.list(scope, Object.assign(Object.create(null), { page: 1 }) as Filters)).toEqual([...keys.lists(scope), { page: 1 }]);
    expect(keys.list(scope, {})).toEqual([...keys.lists(scope), {}]);
  });
});
