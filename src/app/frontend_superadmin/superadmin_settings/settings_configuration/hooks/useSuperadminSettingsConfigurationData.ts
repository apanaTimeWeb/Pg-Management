// DATA FLOW: Local read → validated draft → legacy update → persisted result or error.
'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { superadminSettingsConfigurationLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/schemas/superadmin_settings_configuration_legacy_draft.schemas';

import { settingsApi, SuperadminSettingsLocalAuditWriteError } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/api/superadmin_settings_configuration.api';

import type { SuperadminSettingsConfigurationData, SuperadminSettingsConfigurationLegacyDraft } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/types/superadmin_settings_configuration.types';

export function useSuperadminSettingsConfigurationData() {
  const [settings, setSettings] = useState<SuperadminSettingsConfigurationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  

  useEffect(() => {
    try { setSettings(settingsApi.getSettings()); }
    catch { toast.error('Local demonstration settings could not be loaded.', { id: 'superadmin-settings_configuration-load-failed' }); }
    finally { setLoading(false); }
  }, []);

  const handleSave = (input: SuperadminSettingsConfigurationLegacyDraft | React.FormEvent) => {
    const legacyEvent = 'preventDefault' in input;
    if (legacyEvent) input.preventDefault();
    if (!settings) return;
    const parsed = superadminSettingsConfigurationLegacyDraftSchema.safeParse(legacyEvent ? settings : input);
    if (!parsed.success) { toast.error('Enter a valid time and non-negative whole-number notice period.', { id: 'superadmin-settings_configuration-invalid-draft' }); return; }
    setSaving(true);
    try { setSettings(settingsApi.updateSettings(parsed.data)); toast.success('Local demonstration settings saved.', { id: 'superadmin-settings_configuration-saved' }); }
    catch (error) {
      if (error instanceof SuperadminSettingsLocalAuditWriteError) { setSettings(error.updated); toast.error(error.message, { id: 'superadmin-settings_configuration-audit-failed' }); }
      else toast.error('Local demonstration settings could not be saved.', { id: 'superadmin-settings_configuration-save-failed' });
    }
    finally { setSaving(false); }
  };

  return {
    settings,
    setSettings,
    loading,
    saving,
    handleSave
  };
}

