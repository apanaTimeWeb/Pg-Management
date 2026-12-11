import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { listBroadcasts, createBroadcast } from '../manager_broadcasts_announcements_api/ManagerBroadcastsAnnouncementsApi';

const storage = vi.hoisted(() => ({ getAll: vi.fn(), getById: vi.fn(), insert: vi.fn(), update: vi.fn() }));
vi.mock('@/lib/storage/db', () => ({ db: storage }));
vi.mock('@/lib/utils/id', () => ({ createId: (prefix: string) => prefix + '-test' }));
const timestamp = '2026-01-02T03:04:05.000Z';
beforeEach(() => { vi.resetAllMocks(); vi.useFakeTimers(); vi.setSystemTime(new Date(timestamp)); storage.getAll.mockReturnValue([]); });
afterEach(() => vi.useRealTimers());
describe('broadcast storage contract', () => {
  it('filters and sorts original broadcasts', () => { const a={id:'a',propertyId:'p',createdAt:'2026-01-01'}, b={id:'b',propertyId:'p',createdAt:'2026-01-02'}; storage.getAll.mockReturnValue([a,b,{...b,propertyId:'q'},{...b,isDeleted:true}]); expect(listBroadcasts('p')).toEqual([b,a]); });
  it('preserves audience, floor and actor metadata', () => { const data={propertyId:'p',title:'Notice',message:'Test',audience:'floor' as const,targetFloor:'2',managerId:'m'};createBroadcast(data);expect(storage.insert).toHaveBeenCalledWith(STORAGE_KEYS.BROADCASTS,{id:'brd-test',...data,createdAt:timestamp,updatedAt:timestamp,createdBy:'m',updatedBy:'m',isDeleted:false}); });
});
