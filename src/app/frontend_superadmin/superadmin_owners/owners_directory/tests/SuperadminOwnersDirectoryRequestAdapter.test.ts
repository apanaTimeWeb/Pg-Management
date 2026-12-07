import { describe, expect, it, vi } from 'vitest';
import { ownerRequestsApi } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/api/superadmin_owners_directory.api';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';

describe('legacy owner-request input preservation', () => {
  it('does not expose or mutate deleted requests and rejects unknown status values', () => {
    const read = vi.spyOn(db, 'getAll').mockReturnValue([{ id:'deleted', createdAt:'2026-01-01', updatedAt:'2026-01-01', isDeleted:true }]);
    const update = vi.spyOn(db, 'update');
    try {
      expect(ownerRequestsApi.getById('deleted')).toBeNull();
      expect(ownerRequestsApi.updateStatus('deleted','Approved')).toBeNull();
      read.mockReturnValue([]);
      expect(ownerRequestsApi.updateStatus('missing','Hold')).toBeNull();
      // Deliberately exercise the runtime boundary with an invalid external input.
      expect(() => Reflect.apply(ownerRequestsApi.updateStatus, ownerRequestsApi, ['demo','invalid'])).toThrow('Invalid owner request status.');
      expect(update).not.toHaveBeenCalled();
    } finally { read.mockRestore(); update.mockRestore(); }
  });
  it('rejects non-text lifecycle reasons before accessing persistence', () => {
    const read = vi.spyOn(db, 'getAll');
    const update = vi.spyOn(db, 'update');
    try {
      for (const reason of [null, 42, {message:'demo'}]) {
        expect(() => Reflect.apply(ownerRequestsApi.updateStatus, ownerRequestsApi, ['demo','Rejected',reason])).toThrow('Invalid owner request reason.');
      }
      expect(read).not.toHaveBeenCalled();
      expect(update).not.toHaveBeenCalled();
    } finally { read.mockRestore(); update.mockRestore(); }
  });
  it('keeps submitted source fields and generates lifecycle metadata', () => {
    const read = vi.spyOn(db, 'getAll').mockReturnValue([]);
    const insert = vi.spyOn(db, 'insert').mockImplementation((_key, item) => item);
    try {
      const input = {name:'Demo', businessName:'Demo PG', email:'demo@example.test', phone:'0000000000', city:'Demo city', pgCount:2, bedCount:40, planId:'p1', gst:'demo', message:'Demo request'};
      const record = ownerRequestsApi.create(input);
      expect(record).toMatchObject({...input, status:'Pending', isDeleted:false, createdBy:'public'});
      expect(record.id).toBeTruthy();
      expect(insert).toHaveBeenCalledWith(STORAGE_KEYS.OWNER_REQUESTS, record);
    } finally { read.mockRestore(); insert.mockRestore(); }
  });
  it('rejects malformed request drafts without persistence', () => {
    const insert = vi.spyOn(db, 'insert');
    const valid = {name:'Demo',businessName:'Demo PG',email:'demo@example.test',phone:'0000000000',city:'Demo city',pgCount:2,bedCount:40};
    try {
      for (const invalid of [null, {...valid,name:'  '}, {...valid,email:'invalid'}, {...valid,pgCount:0}, {...valid,bedCount:1.5}, {...valid,bedCount:NaN}, {...valid,message:42}]) {
        expect(() => Reflect.apply(ownerRequestsApi.create, ownerRequestsApi, [invalid])).toThrow('Invalid local owner request.');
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
    expect(() => ownerRequestsApi.create({name:'Demo',businessName:'Demo',email:'demo@example.test',phone:'9999999999',city:'Demo',pgCount:1,bedCount:1})).toThrow('Local demonstration storage is unavailable.');
    expect(() => ownerRequestsApi.list()).toThrow('Local demonstration storage is unavailable.');
    expect(() => ownerRequestsApi.getById('demo')).toThrow('Local demonstration storage is unavailable.');
    expect(() => ownerRequestsApi.updateStatus('demo','Approved')).toThrow('Local demonstration storage is unavailable.');
    expect(read).not.toHaveBeenCalled();
    expect(storageRead).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); storageRead.mockRestore(); write.mockRestore(); vi.unstubAllEnvs(); }
});


it('rejects malformed or duplicate local records rather than displaying or seeding over them', () => {
  const valid = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',createdBy:'system',updatedBy:'system',isDeleted:false,name:'Demo',businessName:'Demo PG',email:'demo@example.test',phone:'0000000000',city:'Demo',pgCount:1,bedCount:20,status:'Pending'};
  const list = vi.spyOn(db,'getAll').mockReturnValue([valid,{...valid}]);
  const insert = vi.spyOn(db,'insert');
  try {
    expect(() => ownerRequestsApi.list()).toThrow('Invalid or duplicate local demonstration records.');
    list.mockReturnValue([{...valid,createdAt:'invalid-date'}]);
    expect(() => ownerRequestsApi.list()).toThrow('Invalid or duplicate local demonstration records.');
    list.mockReturnValue([{...valid,pgCount:0}]);
    expect(() => ownerRequestsApi.list()).toThrow('Invalid local demonstration record.');
    expect(insert).not.toHaveBeenCalled();
  } finally { list.mockRestore(); insert.mockRestore(); }
});

it('normalizes the source legacy beds alias without rewriting storage and rejects conflicts', () => {
  const record = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false,name:'Demo',businessName:'Demo PG',email:'demo@example.test',phone:'0000000000',city:'Demo',pgCount:1,beds:20,status:'Pending'};
  const list = vi.spyOn(db,'getAll').mockReturnValue([record]);
  const update = vi.spyOn(db,'update');
  try {
    expect(ownerRequestsApi.list()[0]?.bedCount).toBe(20);
    expect(update).not.toHaveBeenCalled();
    list.mockReturnValue([{...record,bedCount:21}]);
    expect(() => ownerRequestsApi.list()).toThrow('Conflicting local owner request bed counts.');
  } finally { list.mockRestore(); update.mockRestore(); }
});

it('refuses ambiguous duplicate target identities before a local mutation', () => {
  const row = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false};
  const read = vi.spyOn(db,'getAll').mockReturnValue([row,{...row}]);
  const update = vi.spyOn(db,'update');
  try { expect(() => ownerRequestsApi.updateStatus('demo','Approved')).toThrow('Invalid or duplicate local demonstration records.'); expect(update).not.toHaveBeenCalled(); }
  finally { read.mockRestore(); update.mockRestore(); }
});

it('refuses to append to duplicate or malformed active collections', () => {
  const draft = {name:'Demo',businessName:'Demo PG',email:'demo@example.test',phone:'0000000000',city:'Demo',pgCount:1,bedCount:20};
  const row = {id:'existing',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false};
  const read = vi.spyOn(db,'getAll').mockReturnValue([row,{...row}]);
  const insert = vi.spyOn(db,'insert');
  try {
    expect(() => ownerRequestsApi.create(draft)).toThrow('Invalid or duplicate local demonstration records.');
    read.mockReturnValue([row]);
    expect(() => ownerRequestsApi.create(draft)).toThrow('Invalid local demonstration record.');
    expect(insert).not.toHaveBeenCalled();
  } finally { read.mockRestore(); insert.mockRestore(); }
});
