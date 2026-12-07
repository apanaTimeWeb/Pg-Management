// @ts-nocheck
// DATA FLOW: [AI_TODO: Document data flow direction for useSuperadminSettingsConfigurationData.ts]
'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';

import { settingsApi } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/api/superadmin_settings_configuration.api';

import type { SuperadminSettingsConfigurationData } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/types/SuperadminSettingsConfiguration.types';

export function useSuperadminSettingsConfigurationData() {
  const [settings, setSettings] = useState<SuperadminSettingsConfigurationData | null>({} as SuperadminSettingsConfigurationData); // Will be populated by useEffect but no loading screen
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  

  useEffect(() => {
    setSettings(settingsApi.getSettings() as SuperadminSettingsConfigurationData);
    setLoading(false);
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    settingsApi.updateSettings(settings as unknown as import('@/app/frontend_superadmin/superadmin_settings/settings_configuration/api/superadmin_settings_configuration.api').PlatformSettings);
    setTimeout(() => {
      setSaving(false);
      toast.success('Platform settings saved successfully.');
    }, 500);
  };

  return {
    settings,
    setSettings,
    loading,
    saving,
    handleSave
  };
}

