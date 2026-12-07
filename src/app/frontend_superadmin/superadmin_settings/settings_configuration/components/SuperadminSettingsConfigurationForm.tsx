// RESPONSIBILITY: Renders the SuperadminSettingsConfigurationForm component.
import React, { useId } from 'react';
import { ShieldAlert, Clock, Smartphone, Info, Save } from 'lucide-react';

import type { SuperadminSettingsConfigurationFormProps } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/types/SuperadminSettingsConfiguration.types';

export const SuperadminSettingsConfigurationForm: React.FC<SuperadminSettingsConfigurationFormProps> = ({ settings, setSettings, handleSave, saving }) => {
  const id = useId();
  return (
    <form onSubmit={handleSave} className="space-y-6">
      <p role="status" className="text-sm text-text-secondary">Local settings demonstration only. Server enforcement, messaging and policy changes are not connected.</p>
      {/* Security & Access */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-page border-b border-border p-4 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-primary">Security & Operations</h2>
        </div>
        <div className="p-6 space-y-4">
          <label className="flex items-center gap-3 p-3 border border rounded-[var(--radius-md,8px)] hover:bg-page motion-safe:transition-colors cursor-pointer">
            <input 
              type="checkbox" 
              checked={settings.maintenanceMode} 
              onChange={e => setSettings({...settings, maintenanceMode: e.target.checked})} 
              className="w-4 h-4 text-primary bg-input border rounded focus:ring-primary" 
            />
            <div>
              <div className="font-medium text-primary text-sm">Maintenance Mode</div>
              <div className="text-secondary text-xs">Intended maintenance policy; this preview does not block logins.</div>
            </div>
          </label>
          
          <label className="flex items-center gap-3 p-3 border border rounded-[var(--radius-md,8px)] hover:bg-page motion-safe:transition-colors cursor-pointer">
            <input 
              type="checkbox" 
              checked={settings.otpEnabled} 
              onChange={e => setSettings({...settings, otpEnabled: e.target.checked})} 
              className="w-4 h-4 text-primary bg-input border rounded focus:ring-primary" 
            />
            <div>
              <div className="font-medium text-primary text-sm">Enforce 2FA / OTP Logins</div>
              <div className="text-secondary text-xs">Intended OTP policy; this preview does not enforce authentication.</div>
            </div>
          </label>
        </div>
      </div>

      {/* Defaults */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-page border-b border-border p-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-primary">System Defaults</h2>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor={id+'-defaultNightEntryTime'} className="block text-xs font-medium text-secondary mb-1">Default Night Entry Time limit</label>
            <input 
              type="time" 
              id={id+'-defaultNightEntryTime'} value={settings.defaultNightEntryTime} 
              onChange={e => setSettings({...settings, defaultNightEntryTime: e.target.value})} 
              className="w-full bg-input border border text-primary p-2.5 rounded-[var(--radius-md,8px)] text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors" 
            />
            <p className="text-[11px] text-secondary mt-1">Demonstration default; server application is not verified.</p>
          </div>
          <div>
            <label htmlFor={id+'-defaultNoticeDays'} className="block text-xs font-medium text-secondary mb-1">Default Notice Period (Days)</label>
            <input 
              type="number" min="0" step="1" 
              id={id+'-defaultNoticeDays'} value={settings.defaultNoticeDays} 
              onChange={e => setSettings({...settings, defaultNoticeDays: parseInt(e.target.value) || 0})} 
              className="w-full bg-input border border text-primary p-2.5 rounded-[var(--radius-md,8px)] text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors" 
            />
          </div>
        </div>
      </div>

      {/* Communication */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-page border-b border-border p-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-primary">Communication & Support</h2>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label htmlFor={id+'-supportPhone'} className="block text-xs font-medium text-secondary mb-1">Global Support Phone (visible to students)</label>
            <input 
              type="text" 
              id={id+'-supportPhone'} value={settings.supportPhone} 
              onChange={e => setSettings({...settings, supportPhone: e.target.value})} 
              className="w-full max-w-sm bg-input border border text-primary p-2.5 rounded-[var(--radius-md,8px)] text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors" 
            />
          </div>
          <label className="flex items-center gap-3 p-3 border border rounded-[var(--radius-md,8px)] hover:bg-page motion-safe:transition-colors cursor-pointer max-w-sm">
            <input 
              type="checkbox" 
              checked={settings.whatsappEnabled} 
              onChange={e => setSettings({...settings, whatsappEnabled: e.target.checked})} 
              className="w-4 h-4 text-primary bg-input border rounded focus:ring-primary" 
            />
            <div>
              <div className="font-medium text-primary text-sm">WhatsApp Integration</div>
              <div className="text-secondary text-xs">Intended messaging preference; no live API is called.</div>
            </div>
          </label>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-border mt-8">
        <div className="flex items-center gap-2 text-secondary text-sm">
          <Info className="w-4 h-4" /> Only the legacy local demonstration is updated.
        </div>
        <button 
          type="submit" 
          disabled={saving} 
          className="flex items-center gap-2 bg-primary-subtle text-text-primary border border-border px-6 py-2.5 rounded-xl font-semibold hover:bg-overlay transition-colors disabled:opacity-50 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
        >
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

    </form>
  );
};
