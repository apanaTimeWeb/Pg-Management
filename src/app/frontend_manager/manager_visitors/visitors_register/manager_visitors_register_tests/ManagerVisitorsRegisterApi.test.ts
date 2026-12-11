import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { listVisitors, updateVisitorStatus } from '../manager_visitors_register_api/ManagerVisitorsRegisterApi';

const storage = vi.hoisted(() => ({ getAll: vi.fn(), getById: vi.fn(), insert: vi.fn(), update: vi.fn() }));
vi.mock('@/lib/storage/db', () => ({ db: storage }));
vi.mock('@/lib/utils/id', () => ({ createId: (prefix: string) => prefix + '-test' }));
const timestamp = '2026-01-02T03:04:05.000Z';
beforeEach(() => { vi.resetAllMocks(); vi.useFakeTimers(); vi.setSystemTime(new Date(timestamp)); storage.getAll.mockReturnValue([]); });
afterEach(() => vi.useRealTimers());
describe('visitor storage contract', () => {
  it('empty property returns without accessing storage', () => { expect(listVisitors('')).toEqual([]); expect(storage.getAll).not.toHaveBeenCalled(); });
  it('seeds exactly two records when property has none', () => { listVisitors('p'); expect(storage.insert).toHaveBeenCalledTimes(2); expect(storage.insert.mock.calls.map(c=>c[1].status)).toEqual(['pending','checked_in']); });
  it('preserves check-in and checkout timestamps', () => { updateVisitorStatus('v','checked_in','m'); expect(storage.update).toHaveBeenLastCalledWith(STORAGE_KEYS.VISITORS,'v',{status:'checked_in',updatedBy:'m',updatedAt:timestamp,checkInTime:timestamp}); updateVisitorStatus('v','checked_out','m'); expect(storage.update).toHaveBeenLastCalledWith(STORAGE_KEYS.VISITORS,'v',{status:'checked_out',updatedBy:'m',updatedAt:timestamp,checkOutTime:timestamp}); });
});
