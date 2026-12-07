import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { settingsApi } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/api/superadmin_settings_configuration.api';
import { SuperadminSettingsConfigurationDataSync } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationDataSync';

 describe('unsafe legacy backup boundary', () => {
  it('refuses both operations without touching browser storage', () => {
    const read = vi.spyOn(Storage.prototype, 'getItem');
    const write = vi.spyOn(Storage.prototype, 'setItem');
    const remove = vi.spyOn(Storage.prototype, 'removeItem');
    try {
      expect(() => settingsApi.exportDatabase()).toThrow(/verified backup authorization/);
      expect(settingsApi.importDatabase('{"spg_current_session":{}}')).toBe(false);
      expect(read).not.toHaveBeenCalled();
      expect(write).not.toHaveBeenCalled();
      expect(remove).not.toHaveBeenCalled();
    } finally { read.mockRestore(); write.mockRestore(); remove.mockRestore(); }
  });
  it('renders both former backup controls as unavailable', () => {
    render(<SuperadminSettingsConfigurationDataSync handleExport={vi.fn()} handleImport={vi.fn()} isImporting={false}/>);
    expect(screen.getByRole('button', { name: 'Export JSON Backup' })).toHaveProperty('disabled', true);
    expect(screen.getByRole('button', { name: 'Import & Replace DB' })).toHaveProperty('disabled', true);
  });
});
