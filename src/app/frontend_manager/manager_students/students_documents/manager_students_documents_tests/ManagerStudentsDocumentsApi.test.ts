import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { listDocuments } from '../manager_students_documents_api/ManagerStudentsDocumentsApi';

const storage = vi.hoisted(() => ({ getAll: vi.fn(), getById: vi.fn(), insert: vi.fn(), update: vi.fn() }));
vi.mock('@/lib/storage/db', () => ({ db: storage }));
vi.mock('@/lib/utils/id', () => ({ createId: (prefix: string) => prefix + '-test' }));
const timestamp = '2026-01-02T03:04:05.000Z';
beforeEach(() => { vi.resetAllMocks(); vi.useFakeTimers(); vi.setSystemTime(new Date(timestamp)); storage.getAll.mockReturnValue([]); });
afterEach(() => vi.useRealTimers());
describe('stored document reader', () => {
  it('filters and sorts without mutation', () => { const a={id:'a',propertyId:'p',createdAt:'2026-01-01'}, b={id:'b',propertyId:'p',createdAt:'2026-01-02'};storage.getAll.mockReturnValue([a,b,{...b,propertyId:'q'},{...b,isDeleted:true}]);expect(listDocuments('p')).toEqual([b,a]);expect(storage.insert).not.toHaveBeenCalled();expect(storage.update).not.toHaveBeenCalled(); });
});
