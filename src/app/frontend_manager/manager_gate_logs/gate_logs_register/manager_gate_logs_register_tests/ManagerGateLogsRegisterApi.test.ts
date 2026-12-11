import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { listGateLogs, addGateLog } from '../manager_gate_logs_register_api/ManagerGateLogsRegisterApi';

const storage = vi.hoisted(() => ({ getAll: vi.fn(), getById: vi.fn(), insert: vi.fn(), update: vi.fn() }));
vi.mock('@/lib/storage/db', () => ({ db: storage }));
vi.mock('@/lib/utils/id', () => ({ createId: (prefix: string) => prefix + '-test' }));
const timestamp = '2026-01-02T03:04:05.000Z';
beforeEach(() => { vi.resetAllMocks(); vi.useFakeTimers(); vi.setSystemTime(new Date(timestamp)); storage.getAll.mockReturnValue([]); });
afterEach(() => vi.useRealTimers());
describe('stored gate log contract', () => {
  it('filters and sorts records', () => { const a={id:'a',propertyId:'p',createdAt:'2026-01-01'}, b={id:'b',propertyId:'p',createdAt:'2026-01-02'}; storage.getAll.mockReturnValue([a,b,{...b,propertyId:'q'},{...b,isDeleted:true}]); expect(listGateLogs('p')).toEqual([b,a]); });
  it('inserts original fields and actor', () => { const data={propertyId:'p',studentId:'s',type:'entry' as const,isLate:true,managerId:'m'}; addGateLog(data); expect(storage.insert).toHaveBeenCalledWith(STORAGE_KEYS.GATE_LOGS,{id:'gat-test',...data,timestamp,createdAt:timestamp,updatedAt:timestamp,createdBy:'m',updatedBy:'m',isDeleted:false}); });
});
