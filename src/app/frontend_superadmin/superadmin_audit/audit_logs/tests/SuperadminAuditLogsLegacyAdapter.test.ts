import { describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { auditApi } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/api/superadmin_audit_logs.api';

describe('legacy demonstration audit record integrity', () => {
  it('projects only known fields and generates its own record identity', () => {
    const insert = vi.spyOn(db, 'insert').mockImplementation((_key, item) => item);
    try {
      const input = { actorId:'demo', actorRole:'superadmin' as const, action:'demo', entity:'sample', entityId:'sample-1', meta:{example:true}, id:'caller-id', extra:'unknown', isDeleted:true };
      const record = auditApi.write(input);
      expect(record.id).not.toBe(input.id);
      expect(record).toMatchObject({actorId:'demo',actorRole:'superadmin',action:'demo',entity:'sample',entityId:'sample-1',meta:{example:true},isDeleted:false});
      expect(record).not.toHaveProperty('extra');
      expect(insert).toHaveBeenCalledWith(STORAGE_KEYS.AUDIT_LOGS,record);
    } finally { insert.mockRestore(); }
  });
  it('excludes deleted local audit records from display reads', () => {
    const active = {id:'active',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false};
    const list = vi.spyOn(db,'getAll').mockReturnValue([active,{...active,id:'deleted',isDeleted:true}]);
    try { expect(auditApi.getAll().map(record => record.id)).toEqual(['active']); }
    finally { list.mockRestore(); }
  });
  it('rejects malformed actor and record fields before persistence', () => {
    const insert = vi.spyOn(db, 'insert');
    const valid = {actorId:'demo',actorRole:'superadmin',action:'demo',entity:'sample',entityId:'sample-1'};
    try {
      for (const invalid of [null, {...valid,actorId:' '}, {...valid,actorRole:'invalid'}, {...valid,action:42}, {...valid,entityId:''}]) {
        expect(() => Reflect.apply(auditApi.write, auditApi, [invalid])).toThrow('Invalid local audit record.');
      }
      expect(insert).not.toHaveBeenCalled();
    } finally { insert.mockRestore(); }
  });
});
