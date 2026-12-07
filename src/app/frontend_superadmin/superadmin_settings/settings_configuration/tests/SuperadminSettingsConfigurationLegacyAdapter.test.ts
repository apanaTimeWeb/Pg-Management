import { describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/storage/db';
import { settingsApi } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/api/superadmin_settings_configuration.api';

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
