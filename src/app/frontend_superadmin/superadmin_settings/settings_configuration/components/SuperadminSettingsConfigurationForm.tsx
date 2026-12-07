'use client';
import React, { useId, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { superadminSettingsConfigurationLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/schemas/superadmin_settings_configuration_legacy_draft.schemas';
import { ShieldAlert, Clock, Smartphone, Info, Save } from 'lucide-react';

import type { SuperadminSettingsConfigurationFormProps, SuperadminSettingsConfigurationLegacyDraft } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/types/superadmin_settings_configuration.types';

export const SuperadminSettingsConfigurationForm: React.FC<SuperadminSettingsConfigurationFormProps> = ({ settings, handleSave, saving }) => {
  const id = useId();
  const { register, reset, handleSubmit, formState: {errors, isSubmitting, isDirty} } = useForm<SuperadminSettingsConfigurationLegacyDraft>({resolver:zodResolver(superadminSettingsConfigurationLegacyDraftSchema),defaultValues:settings});
  useEffect(()=>reset(settings),[settings,reset]);
  useEffect(()=>{
    if(!isDirty)return;
    const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};
    window.addEventListener('beforeunload',warn);
    return()=>window.removeEventListener('beforeunload',warn);
  },[isDirty]);

  return (
    <form noValidate onSubmit={handleSubmit(handleSave)} className="space-y-6">
      <p role="status" className="text-sm text-text-secondary">Local settings demonstration only. Server enforcement, messaging and policy changes are not connected.</p>
      {/* Security & Access */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-page border-b border-border p-4 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-text-primary">Security & Operations</h2>
        </div>
        <div className="p-6 space-y-4">
          <label className="flex items-center gap-3 p-3 border border rounded-md hover:bg-page motion-safe:transition-colors cursor-pointer">
            <input 
              type="checkbox" 
              {...register('maintenanceMode')} 
              className="w-4 h-4 text-text-primary bg-input border rounded focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
            />
            <div>
              <div className="font-medium text-primary text-sm">Maintenance Mode</div>
              <div className="text-text-secondary text-xs">Intended maintenance policy; this preview does not block logins.</div>
            </div>
          </label>
          
          <label className="flex items-center gap-3 p-3 border border rounded-md hover:bg-page motion-safe:transition-colors cursor-pointer">
            <input 
              type="checkbox" 
              {...register('otpEnabled')} 
              className="w-4 h-4 text-text-primary bg-input border rounded focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
            />
            <div>
              <div className="font-medium text-primary text-sm">Enforce 2FA / OTP Logins</div>
              <div className="text-text-secondary text-xs">Intended OTP policy; this preview does not enforce authentication.</div>
            </div>
          </label>
        </div>
      </div>

      {/* Defaults */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-page border-b border-border p-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-text-primary">System Defaults</h2>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor={id+'-defaultNightEntryTime'} className="block text-xs font-medium text-text-secondary mb-1">Default Night Entry Time limit</label>
            <input 
              type="time" 
              id={id+'-defaultNightEntryTime'} {...register('defaultNightEntryTime')} aria-invalid={Boolean(errors.defaultNightEntryTime)} aria-describedby={errors.defaultNightEntryTime?id+'-defaultNightEntryTime-error':undefined} 
              className="w-full bg-input border border text-text-primary p-2.5 rounded-md text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
            />
            <p className="text-[11px] text-text-secondary mt-1">Demonstration default; server application is not verified.</p>{errors.defaultNightEntryTime&&<p id={id+'-defaultNightEntryTime-error'} role="alert" className="text-sm text-danger">Enter a valid time.</p>}
          </div>
          <div>
            <label htmlFor={id+'-defaultNoticeDays'} className="block text-xs font-medium text-text-secondary mb-1">Default Notice Period (Days)</label>
            <input 
              type="number" min="0" step="1" 
              id={id+'-defaultNoticeDays'} {...register('defaultNoticeDays', {valueAsNumber:true})} aria-invalid={Boolean(errors.defaultNoticeDays)} aria-describedby={errors.defaultNoticeDays?id+'-defaultNoticeDays-error':undefined} 
              className="w-full bg-input border border text-text-primary p-2.5 rounded-md text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
            />
            {errors.defaultNoticeDays&&<p id={id+'-defaultNoticeDays-error'} role="alert" className="text-sm text-danger">Enter a non-negative whole number.</p>}
          </div>
        </div>
      </div>

      {/* Communication */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-page border-b border-border p-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-text-primary">Communication & Support</h2>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label htmlFor={id+'-supportPhone'} className="block text-xs font-medium text-text-secondary mb-1">Global Support Phone (preview)</label>
            <input 
              type="text" 
              id={id+'-supportPhone'} {...register('supportPhone')} aria-invalid={Boolean(errors.supportPhone)} aria-describedby={errors.supportPhone?id+'-supportPhone-error':undefined} 
              className="w-full max-w-sm bg-input border border text-text-primary p-2.5 rounded-md text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
            />
            {errors.supportPhone&&<p id={id+'-supportPhone-error'} role="alert" className="text-sm text-danger">Enter a valid text value.</p>}
          </div>
          <label className="flex items-center gap-3 p-3 border border rounded-md hover:bg-page motion-safe:transition-colors cursor-pointer max-w-sm">
            <input 
              type="checkbox" 
              {...register('whatsappEnabled')} 
              className="w-4 h-4 text-text-primary bg-input border rounded focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
            />
            <div>
              <div className="font-medium text-primary text-sm">WhatsApp Integration</div>
              <div className="text-text-secondary text-xs">Intended messaging preference; no live API is called.</div>
            </div>
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-border mt-8">
        <div className="flex items-center gap-2 text-text-secondary text-sm">
          <Info className="w-4 h-4" /> Only the legacy local demonstration is updated.
        </div>
        <button type="button" disabled={!isDirty||saving||isSubmitting} onClick={()=>reset(settings)} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus disabled:opacity-50">Reset draft</button>
        <button 
          type="submit" 
          disabled={saving||isSubmitting} 
          className="flex items-center gap-2 bg-primary-subtle text-text-primary border border-border px-6 py-2.5 rounded-xl font-semibold hover:bg-overlay motion-safe:transition-colors disabled:opacity-50 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        >
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

    </form>
  );
};
