import { describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { pricingApi } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/api/superadmin_properties_portfolio.api';

const draft = {propertyId:'demo', name:'Demo pricing', startMonth:11, endMonth:2, adjustmentType:'fixed' as const, adjustmentValue:-10};
describe('legacy pricing adapter boundary', () => {
  it('validates existing month and field constraints without inventing adjustment or season policy', () => {
    const insert = vi.spyOn(db, 'insert').mockImplementation((_key, record) => record);
    try {
      for (const invalid of [{...draft,propertyId:'  '}, {...draft,name:'  '}, {...draft,startMonth:0}, {...draft,endMonth:13}, {...draft,adjustmentValue:Infinity}, {...draft,isDeleted:true}]) {
        expect(() => pricingApi.create(invalid,'demo')).toThrow('Invalid local pricing rule.');
      }
      expect(insert).not.toHaveBeenCalled();
      const result = pricingApi.create(draft,'demo');
      expect(result).toMatchObject({...draft, createdBy:'demo', isDeleted:false});
      expect(insert).toHaveBeenCalledWith(STORAGE_KEYS.PRICING_RULES,result);
    } finally { insert.mockRestore(); }
  });
  it('refuses to delete missing or already deleted records', () => {
    const read = vi.spyOn(db, 'getById').mockReturnValue(null);
    const update = vi.spyOn(db, 'update');
    try {
      expect(() => pricingApi.delete('missing','demo')).toThrow('Pricing rule not found.');
      read.mockReturnValue({id:'deleted',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:true});
      expect(() => pricingApi.delete('deleted','demo')).toThrow('Pricing rule not found.');
      expect(update).not.toHaveBeenCalled();
    } finally { read.mockRestore(); update.mockRestore(); }
  });
});
