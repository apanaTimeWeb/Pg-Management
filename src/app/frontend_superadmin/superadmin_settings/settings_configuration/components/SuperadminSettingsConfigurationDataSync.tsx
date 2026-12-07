'use client';
import { Database, Download, Upload, AlertTriangle } from 'lucide-react';
import type { SuperadminSettingsConfigurationDataSyncProps } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/types/superadmin_settings_configuration.types';

export function SuperadminSettingsConfigurationDataSync(_props: SuperadminSettingsConfigurationDataSyncProps) {
  return (
    <section className="bg-card border border-border rounded-xl overflow-hidden mt-8" aria-label="Data Management">
      <div className="bg-bg-page border-b border-border p-4 flex items-center gap-2">
        <Database className="w-5 h-5 text-primary" aria-hidden="true"/>
        <h2 className="font-bold text-text-primary">Data Management</h2>
      </div>
      <div className="p-6 space-y-4">
        <p role="status" className="text-sm text-text-secondary">Backup and restore require verified server authorization, tenant scope, redaction and restore validation. Browser-wide export and replacement are unavailable.</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button type="button" disabled className="flex-1 min-h-11 flex items-center justify-center gap-2 border border-border rounded-lg px-4 py-3 text-text-secondary disabled:opacity-60"><Download className="w-5 h-5" aria-hidden="true"/> Export JSON Backup</button>
          <button type="button" disabled className="flex-1 min-h-11 flex items-center justify-center gap-2 border border-border rounded-lg px-4 py-3 text-text-secondary disabled:opacity-60"><Upload className="w-5 h-5" aria-hidden="true"/> Import &amp; Replace DB</button>
        </div>
        <p className="bg-warning-bg border border-warning rounded-lg p-4 flex gap-3 text-sm text-text-primary"><AlertTriangle className="w-5 h-5 shrink-0 text-warning" aria-hidden="true"/> No local data is read, exported, deleted or replaced by these controls.</p>
      </div>
    </section>
  );
}
