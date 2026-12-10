'use client';

import { Building2, Save } from 'lucide-react';

/** Original heading and alert-only save; no persistence. */
export function OwnerSettingsConfigurationSampleHeader() {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <Building2 className="w-7 h-7 text-[#F5A623]" />
            Property Settings
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Configure property-level settings, rules, fees, and operations for this PG.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button data-testid="owner_settings_configuration-sample-save" onClick={() => alert('Settings Saved Successfully!')} className="flex items-center gap-2 bg-[#F5A623] hover:bg-[#e09612] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors">
            <Save className="w-4 h-4" /> Save All Changes
          </button>
        </div>
      </div>
  );
}
