import { describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { pricingApi } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/api/superadmin_properties_portfolio.api';

const draft = {propertyId:'demo', name:'Demo pricing', startMonth:11, endMonth:2, adjustmentType:'fixed' as const, adjustmentValue:-10};
describe('legacy pricing adapter boundary', () => {
  it('validates existing month and field constraints without inventing adjustment or season policy', () => {
    const read = vi.spyOn(db, 'getAll').mockReturnValue([]);
    const insert = vi.spyOn(db, 'insert').mockImplementation((_key, record) => record);
    try {
      for (const invalid of [{...draft,propertyId:'  '}, {...draft,name:'  '}, {...draft,startMonth:0}, {...draft,endMonth:13}, {...draft,adjustmentValue:Infinity}, {...draft,isDeleted:true}]) {
        expect(() => pricingApi.create(invalid,'demo')).toThrow('Invalid local pricing rule.');
      }
      expect(insert).not.toHaveBeenCalled();
      const result = pricingApi.create(draft,'demo');
      expect(result).toMatchObject({...draft, createdBy:'demo', isDeleted:false});
      expect(insert).toHaveBeenCalledWith(STORAGE_KEYS.PRICING_RULES,result);
    } finally { read.mockRestore(); insert.mockRestore(); }
  });
  it('refuses to delete missing or already deleted records', () => {
    const read = vi.spyOn(db, 'getAll').mockReturnValue([]);
    const update = vi.spyOn(db, 'update');
    try {
      expect(() => pricingApi.delete('missing','demo')).toThrow('Pricing rule not found.');
      read.mockReturnValue([{id:'deleted',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:true}]);
      expect(() => pricingApi.delete('deleted','demo')).toThrow('Pricing rule not found.');
      expect(update).not.toHaveBeenCalled();
    } finally { read.mockRestore(); update.mockRestore(); }
  });
});


it('blocks all legacy business storage operations in production before storage access', () => {
  vi.stubEnv('NODE_ENV', 'production');
  const read = vi.spyOn(db, 'getAll');
  const write = vi.spyOn(Storage.prototype, 'setItem');
  const storageRead = vi.spyOn(Storage.prototype, 'getItem');
  try {
    expect(() => pricingApi.listByProperty('demo')).toThrow('Local demonstration storage is unavailable.');
    expect(() => pricingApi.create({propertyId:'demo',name:'Demo',startMonth:1,endMonth:2,adjustmentType:'fixed',adjustmentValue:1},'demo')).toThrow('Local demonstration storage is unavailable.');
    expect(() => pricingApi.delete('demo','demo')).toThrow('Local demonstration storage is unavailable.');
    expect(read).not.toHaveBeenCalled();
    expect(storageRead).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); storageRead.mockRestore(); write.mockRestore(); vi.unstubAllEnvs(); }
});


it('rejects malformed or duplicate local records rather than displaying or seeding over them', () => {
  const valid = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',createdBy:'system',updatedBy:'system',isDeleted:false,propertyId:'demo',name:'Demo',startMonth:1,endMonth:2,adjustmentType:'fixed',adjustmentValue:10};
  const list = vi.spyOn(db,'getAll').mockReturnValue([valid,{...valid}]);
  const insert = vi.spyOn(db,'insert');
  try {
    expect(() => pricingApi.listByProperty('demo')).toThrow('Invalid or duplicate local demonstration records.');
    list.mockReturnValue([{...valid,createdAt:'invalid-date'}]);
    expect(() => pricingApi.listByProperty('demo')).toThrow('Invalid or duplicate local demonstration records.');
    list.mockReturnValue([{...valid,startMonth:13}]);
    expect(() => pricingApi.listByProperty('demo')).toThrow('Invalid local demonstration record.');
    expect(insert).not.toHaveBeenCalled();
  } finally { list.mockRestore(); insert.mockRestore(); }
});

it('refuses ambiguous duplicate target identities before a local mutation', () => {
  const row = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false};
  const read = vi.spyOn(db,'getAll').mockReturnValue([row,{...row}]);
  const update = vi.spyOn(db,'update');
  try { expect(() => pricingApi.delete('demo','demo')).toThrow('Invalid or duplicate local demonstration records.'); expect(update).not.toHaveBeenCalled(); }
  finally { read.mockRestore(); update.mockRestore(); }
});

it('refuses to append to duplicate or malformed active collections', () => {
  const input = {propertyId:'demo',name:'Demo',startMonth:1,endMonth:2,adjustmentType:'fixed' as const,adjustmentValue:10};
  const row = {id:'existing',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false};
  const read = vi.spyOn(db,'getAll').mockReturnValue([row,{...row}]);
  const insert = vi.spyOn(db,'insert');
  try {
    expect(() => pricingApi.create(input,'demo')).toThrow('Invalid or duplicate local demonstration records.');
    read.mockReturnValue([row]);
    expect(() => pricingApi.create(input,'demo')).toThrow('Invalid local demonstration record.');
    expect(insert).not.toHaveBeenCalled();
  } finally { read.mockRestore(); insert.mockRestore(); }
});
