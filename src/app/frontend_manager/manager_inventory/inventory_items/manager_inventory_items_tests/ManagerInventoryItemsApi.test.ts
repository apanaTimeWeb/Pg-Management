import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { listInventory, updateInventory, addInventoryItem } from '../manager_inventory_items_api/ManagerInventoryItemsApi';

const storage = vi.hoisted(() => ({ getAll: vi.fn(), getById: vi.fn(), insert: vi.fn(), update: vi.fn() }));
vi.mock('@/lib/storage/db', () => ({ db: storage }));
vi.mock('@/lib/utils/id', () => ({ createId: (prefix: string) => prefix + '-test' }));
const timestamp = '2026-01-02T03:04:05.000Z';
beforeEach(() => { vi.resetAllMocks(); vi.useFakeTimers(); vi.setSystemTime(new Date(timestamp)); storage.getAll.mockReturnValue([]); });
afterEach(() => vi.useRealTimers());
describe('inventory storage contract', () => {
  it('filters and clamps quantity at zero', () => { const item={id:'i',propertyId:'p',quantity:3}; storage.getAll.mockReturnValue([item,{...item,propertyId:'q'},{...item,isDeleted:true}]); expect(listInventory('p')).toEqual([item]); storage.getById.mockReturnValue(item); updateInventory('i',-5,'m'); expect(storage.update).toHaveBeenCalledWith(STORAGE_KEYS.INVENTORY,'i',{quantity:0,updatedAt:timestamp,updatedBy:'m'}); });
  it('does not update a missing record', () => { updateInventory('missing',2,'m'); expect(storage.update).not.toHaveBeenCalled(); });
  it('inserts original inventory metadata', () => {const data={propertyId:'p',name:'Rice',quantity:4,threshold:1,category:'food',managerId:'m'};addInventoryItem(data);expect(storage.insert).toHaveBeenCalledWith(STORAGE_KEYS.INVENTORY,{id:'inv-test',...data,createdAt:timestamp,updatedAt:timestamp,createdBy:'m',updatedBy:'m',isDeleted:false});});
});
