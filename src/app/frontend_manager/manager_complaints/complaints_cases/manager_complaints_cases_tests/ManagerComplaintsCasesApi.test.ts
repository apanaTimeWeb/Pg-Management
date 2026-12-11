import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { listComplaints, updateComplaintStatus, assignComplaint } from '../manager_complaints_cases_api/ManagerComplaintsCasesApi';

const storage = vi.hoisted(() => ({ getAll: vi.fn(), getById: vi.fn(), insert: vi.fn(), update: vi.fn() }));
vi.mock('@/lib/storage/db', () => ({ db: storage }));
vi.mock('@/lib/utils/id', () => ({ createId: (prefix: string) => prefix + '-test' }));
const timestamp = '2026-01-02T03:04:05.000Z';
beforeEach(() => { vi.resetAllMocks(); vi.useFakeTimers(); vi.setSystemTime(new Date(timestamp)); storage.getAll.mockReturnValue([]); });
afterEach(() => vi.useRealTimers());
describe('complaint storage contract', () => {
  it('filters and sorts complaints', () => { const a={id:'a',propertyId:'p',createdAt:'2026-01-01'}, b={id:'b',propertyId:'p',createdAt:'2026-01-02'};storage.getAll.mockReturnValue([a,b,{...b,propertyId:'q'},{...b,isDeleted:true}]);expect(listComplaints('p')).toEqual([b,a]); });
  it('preserves status and assignment mutations', () => {updateComplaintStatus('c','In Progress','m');expect(storage.update).toHaveBeenLastCalledWith(STORAGE_KEYS.COMPLAINTS,'c',{status:'In Progress',updatedAt:timestamp,updatedBy:'m'});assignComplaint('c','staff','m');expect(storage.update).toHaveBeenLastCalledWith(STORAGE_KEYS.COMPLAINTS,'c',{assignedTo:'staff',updatedAt:timestamp,updatedBy:'m'}); });
});
