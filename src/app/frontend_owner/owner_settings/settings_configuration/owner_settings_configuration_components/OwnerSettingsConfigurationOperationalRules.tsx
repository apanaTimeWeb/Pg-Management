'use client';

import { Shield } from 'lucide-react';
import type { OwnerSettingsConfigurationFormProps } from '../owner_settings_configuration_types/OwnerSettingsConfigurationTypes';

/** Original notice days and night entry cutoff; no actual operational propagation. */
export function OwnerSettingsConfigurationOperationalRules({ formData, onFormChange }: OwnerSettingsConfigurationFormProps) {
  return (
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-5 border-b border-border bg-[rgba(99,102,241,0.05)] flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#2D7D9A]" />
                <h2 className="text-base font-bold text-primary">Operational Rules</h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-primary">Notice Period (Days)</label>
                  <input data-testid="owner_settings_configuration-operational-notice-days"
                    type="number" min="1"
                    value={formData.noticeDays} onChange={e => onFormChange(p => ({...p, noticeDays: parseInt(e.target.value)}))}
                    className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-sm font-medium text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                  <p className="text-xs text-secondary mt-1">Required notice before move-out.</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-primary">Night Entry Cutoff Time</label>
                  <input data-testid="owner_settings_configuration-operational-night-entry"
                    type="time"
                    value={formData.nightEntryTime} onChange={e => onFormChange(p => ({...p, nightEntryTime: e.target.value}))}
                    className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-sm font-medium text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                  <p className="text-xs text-secondary mt-1">Alerts managers if student is late.</p>
                </div>
              </div>
            </div>
  );
}
