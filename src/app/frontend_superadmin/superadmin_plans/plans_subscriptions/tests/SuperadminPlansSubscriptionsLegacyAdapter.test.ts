import { describe, expect, it, vi } from 'vitest';
import { plansApi, SuperadminPlansLocalAuditWriteError } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/api/superadmin_plans_subscriptions.api';
import { db } from '@/lib/storage/db';

describe('legacy plan adapter integrity', () => {
  it('rejects metadata injection and invalid limits before any write', () => {
    const update = vi.spyOn(db, 'update');
    const insert = vi.spyOn(db, 'insert');
    try {
      for (const patch of [{id:'other', price:999}, {maxBeds:0}, {price:-1}, {price:undefined}, {}]) {
        expect(() => plansApi.updatePlan('demo', patch)).toThrow('Invalid local plan update.');
      }
      expect(update).not.toHaveBeenCalled(); expect(insert).not.toHaveBeenCalled();
    } finally { update.mockRestore(); insert.mockRestore(); }
  });
  it('does not record successful audit entries when an update target is missing', () => {
    const read = vi.spyOn(db, 'getById').mockReturnValue(null);
    const update = vi.spyOn(db, 'update');
    const insert = vi.spyOn(db, 'insert');
    try { expect(() => plansApi.updatePlan('missing',{price:999})).toThrow('Plan not found.'); expect(insert).not.toHaveBeenCalled(); }
    finally { read.mockRestore(); update.mockRestore(); insert.mockRestore(); }
  });
  it('does not show or update deleted plans, or reseed when deleted records exist', () => {
    const deleted = {id:'deleted',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:true};
    const list = vi.spyOn(db, 'getAll').mockReturnValue([deleted]);
    const read = vi.spyOn(db, 'getById').mockReturnValue(deleted);
    const update = vi.spyOn(db, 'update');
    const insert = vi.spyOn(db, 'insert');
    try {
      expect(plansApi.listPlans()).toEqual([]);
      expect(() => plansApi.updatePlan('deleted',{price:999})).toThrow('Plan not found.');
      expect(update).not.toHaveBeenCalled(); expect(insert).not.toHaveBeenCalled();
    } finally { list.mockRestore(); read.mockRestore(); update.mockRestore(); insert.mockRestore(); }
  });
});

it('distinguishes a persisted local update from a subsequent audit write failure', () => {
  const record = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false,price:999};
  const read = vi.spyOn(db, 'getById').mockReturnValue(record);
  const update = vi.spyOn(db, 'update').mockReturnValue(record);
  const insert = vi.spyOn(db, 'insert').mockImplementation(() => { throw new Error('storage unavailable'); });
  try {
    expect(() => plansApi.updatePlan('demo',{price:999})).toThrow(SuperadminPlansLocalAuditWriteError);
    expect(update).toHaveBeenCalledTimes(1);
    expect(insert).toHaveBeenCalledTimes(1);
  } finally { read.mockRestore(); update.mockRestore(); insert.mockRestore(); }
});


it('blocks all legacy business storage operations in production before storage access', () => {
  vi.stubEnv('NODE_ENV', 'production');
  const read = vi.spyOn(db, 'getAll');
  const write = vi.spyOn(Storage.prototype, 'setItem');
  const storageRead = vi.spyOn(Storage.prototype, 'getItem');
  try {
    expect(() => plansApi.listPlans()).toThrow('Local demonstration storage is unavailable.');
    expect(() => plansApi.updatePlan('demo',{price:999})).toThrow('Local demonstration storage is unavailable.');
    expect(read).not.toHaveBeenCalled();
    expect(storageRead).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); storageRead.mockRestore(); write.mockRestore(); vi.unstubAllEnvs(); }
});
