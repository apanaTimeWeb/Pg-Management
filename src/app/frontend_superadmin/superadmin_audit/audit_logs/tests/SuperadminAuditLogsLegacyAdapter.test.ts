import { describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { auditApi } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/api/superadmin_audit_logs.api';

describe('legacy demonstration audit record integrity', () => {
  it('projects only known fields and generates its own record identity', () => {
    const read = vi.spyOn(db, 'getAll').mockReturnValue([]);
    const insert = vi.spyOn(db, 'insert').mockImplementation((_key, item) => item);
    try {
      const input = { actorId:'demo', actorRole:'superadmin' as const, action:'demo', entity:'sample', entityId:'sample-1', meta:{example:true}, id:'caller-id', extra:'unknown', isDeleted:true };
      const record = auditApi.write(input);
      expect(record.id).not.toBe(input.id);
      expect(record).toMatchObject({actorId:'demo',actorRole:'superadmin',action:'demo',entity:'sample',entityId:'sample-1',meta:{example:true},isDeleted:false});
      expect(record).not.toHaveProperty('extra');
      expect(insert).toHaveBeenCalledWith(STORAGE_KEYS.AUDIT_LOGS,record);
    } finally { read.mockRestore(); insert.mockRestore(); }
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


it('blocks all legacy business storage operations in production before storage access', () => {
  vi.stubEnv('NODE_ENV', 'production');
  const read = vi.spyOn(db, 'getAll');
  const write = vi.spyOn(Storage.prototype, 'setItem');
  const storageRead = vi.spyOn(Storage.prototype, 'getItem');
  try {
    expect(() => auditApi.getAll()).toThrow('Local demonstration storage is unavailable.');
    expect(() => auditApi.write({actorId:'demo',actorRole:'superadmin',action:'preview',entity:'demo',entityId:'demo'})).toThrow('Local demonstration storage is unavailable.');
    expect(read).not.toHaveBeenCalled();
    expect(storageRead).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); storageRead.mockRestore(); write.mockRestore(); vi.unstubAllEnvs(); }
});

it('rejects malformed or duplicate audit envelopes before a local append', () => {
  const row = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false};
  const read = vi.spyOn(db,'getAll').mockReturnValue([row,{...row}]);
  const insert = vi.spyOn(db,'insert');
  try {
    expect(() => auditApi.getAll()).toThrow('Invalid or duplicate local audit records.');
    expect(() => auditApi.write({actorId:'demo',actorRole:'superadmin',action:'demo',entity:'demo',entityId:'demo'})).toThrow('Invalid or duplicate local audit records.');
    read.mockReturnValue([{...row,createdAt:'bad-date'}]);
    expect(() => auditApi.getAll()).toThrow('Invalid or duplicate local audit records.');
    expect(insert).not.toHaveBeenCalled();
  } finally { read.mockRestore(); insert.mockRestore(); }
});
