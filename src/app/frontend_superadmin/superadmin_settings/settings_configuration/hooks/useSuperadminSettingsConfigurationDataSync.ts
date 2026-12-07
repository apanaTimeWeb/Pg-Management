'use client';
import type { ChangeEvent } from 'react';
import { toast } from 'sonner';

// Legacy caller compatibility. Neither handler reads files or browser storage.
export function useSuperadminSettingsConfigurationDataSync() {
  const handleExport = () => toast.error('Database export requires a verified backup service.');
  const handleImport = (event: ChangeEvent<HTMLInputElement>) => {
    event.currentTarget.value = '';
    toast.error('Database import requires a verified restore service.');
  };
  return { isImporting: false, handleExport, handleImport };
}
