import { describe, expect, it, vi } from 'vitest';
import { ownerRequestsApi } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/api/superadmin_owners_directory.api';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';

describe('legacy owner-request input preservation', () => {
  it('keeps submitted source fields and generates lifecycle metadata', () => {
    const insert = vi.spyOn(db, 'insert').mockImplementation((_key, item) => item);
    try {
      const input = {name:'Demo', businessName:'Demo PG', email:'demo@example.test', phone:'0000000000', city:'Demo city', pgCount:2, bedCount:40, planId:'p1', gst:'demo', message:'Demo request'};
      const record = ownerRequestsApi.create(input);
      expect(record).toMatchObject({...input, status:'Pending', isDeleted:false, createdBy:'public'});
      expect(record.id).toBeTruthy();
      expect(insert).toHaveBeenCalledWith(STORAGE_KEYS.OWNER_REQUESTS, record);
    } finally { insert.mockRestore(); }
  });
});
