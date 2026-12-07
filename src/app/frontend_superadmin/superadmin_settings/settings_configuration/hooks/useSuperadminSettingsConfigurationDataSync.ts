'use client';
import type { ChangeEvent } from 'react';
import { toast } from 'sonner';

// Legacy caller compatibility. Neither handler reads files or browser storage.
export function useSuperadminSettingsConfigurationDataSync() {
  const handleExport = () => toast.error('Database export requires a verified backup service.', { id: 'superadmin-settings_configuration-export-unavailable' });
  const handleImport = (event: ChangeEvent<HTMLInputElement>) => {
    event.currentTarget.value = '';
    toast.error('Database import requires a verified restore service.', { id: 'superadmin-settings_configuration-import-unavailable' });
  };
  return { isImporting: false, handleExport, handleImport };
}
