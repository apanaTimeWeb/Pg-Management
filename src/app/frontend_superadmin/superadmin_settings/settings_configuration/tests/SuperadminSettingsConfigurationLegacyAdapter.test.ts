import { describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/storage/db';
import { settingsApi, SuperadminSettingsLocalAuditWriteError } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/api/superadmin_settings_configuration.api';

describe('legacy settings adapter mutation boundary', () => {
  it('does not return or recreate a deleted settings singleton', () => {
    const read = vi.spyOn(db, 'getAll').mockReturnValue([{id:'set_1',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:true}]);
    const update = vi.spyOn(db, 'update');
    const insert = vi.spyOn(db, 'insert');
    try {
      expect(() => settingsApi.getSettings()).toThrow('Settings record not found.');
      expect(() => settingsApi.updateSettings({defaultNoticeDays:10})).toThrow('Settings record not found.');
      expect(update).not.toHaveBeenCalled(); expect(insert).not.toHaveBeenCalled();
    } finally { read.mockRestore(); update.mockRestore(); insert.mockRestore(); }
  });
  it('rejects invalid and metadata patches before reading or writing storage', () => {
    const read = vi.spyOn(db, 'getAll');
    const update = vi.spyOn(db, 'update');
    const insert = vi.spyOn(db, 'insert');
    try {
      for (const patch of [{id:'other'}, {defaultNoticeDays:-1}, {defaultNightEntryTime:'24:00'}, {supportPhone:undefined}, {}]) {
        expect(() => settingsApi.updateSettings(patch)).toThrow('Invalid local settings update.');
      }
      expect(read).not.toHaveBeenCalled(); expect(update).not.toHaveBeenCalled(); expect(insert).not.toHaveBeenCalled();
    } finally { read.mockRestore(); update.mockRestore(); insert.mockRestore(); }
  });
});

it('distinguishes a persisted local update from a subsequent audit write failure', () => {
  const record = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false,createdBy:'system',updatedBy:'system',otpEnabled:false,defaultNightEntryTime:'22:00',defaultNoticeDays:10,supportPhone:'0000000000',maintenanceMode:false,whatsappEnabled:false};
  const read = vi.spyOn(db, 'getAll').mockReturnValue([record]);
  const update = vi.spyOn(db, 'update').mockReturnValue(record);
  const insert = vi.spyOn(db, 'insert').mockImplementation(() => { throw new Error('storage unavailable'); });
  try {
    expect(() => settingsApi.updateSettings({defaultNoticeDays:10})).toThrow(SuperadminSettingsLocalAuditWriteError);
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
    expect(() => settingsApi.getSettings()).toThrow('Local demonstration storage is unavailable.');
    expect(() => settingsApi.updateSettings({defaultNoticeDays:10})).toThrow('Local demonstration storage is unavailable.');
    expect(read).not.toHaveBeenCalled();
    expect(storageRead).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); storageRead.mockRestore(); write.mockRestore(); vi.unstubAllEnvs(); }
});


it('rejects malformed or duplicate local records rather than displaying or seeding over them', () => {
  const valid = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',createdBy:'system',updatedBy:'system',isDeleted:false,otpEnabled:false,defaultNightEntryTime:'22:00',defaultNoticeDays:10,supportPhone:'0000000000',maintenanceMode:false,whatsappEnabled:false};
  const list = vi.spyOn(db,'getAll').mockReturnValue([valid,{...valid}]);
  const insert = vi.spyOn(db,'insert');
  try {
    expect(() => settingsApi.getSettings()).toThrow('Invalid or duplicate local demonstration records.');
    list.mockReturnValue([{...valid,createdAt:'invalid-date'}]);
    expect(() => settingsApi.getSettings()).toThrow('Invalid or duplicate local demonstration records.');
    list.mockReturnValue([{...valid,defaultNoticeDays:-1}]);
    expect(() => settingsApi.getSettings()).toThrow('Invalid local demonstration record.');
    expect(insert).not.toHaveBeenCalled();
  } finally { list.mockRestore(); insert.mockRestore(); }
});

it('rejects two distinct active singleton records before writing', () => {
  const valid = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',createdBy:'system',updatedBy:'system',isDeleted:false,otpEnabled:false,defaultNightEntryTime:'22:00',defaultNoticeDays:10,supportPhone:'0000000000',maintenanceMode:false,whatsappEnabled:false};
  const read = vi.spyOn(db,'getAll').mockReturnValue([valid,{...valid,id:'other'}]);
  const update = vi.spyOn(db,'update');
  try { expect(() => settingsApi.updateSettings({defaultNoticeDays:10})).toThrow('Ambiguous local settings singleton.'); expect(update).not.toHaveBeenCalled(); }
  finally { read.mockRestore(); update.mockRestore(); }
});
