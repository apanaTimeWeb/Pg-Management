'use client';

import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { OWNER_SETTINGS_CONFIGURATION_DEFAULTS, OWNER_SETTINGS_CONFIGURATION_SAVE_DELAY_MS, OWNER_SETTINGS_CONFIGURATION_SUCCESS_DELAY_MS } from '../owner_settings_configuration_constants/OwnerSettingsConfigurationConstants';
import type { OwnerSettingsConfigurationValues } from '../owner_settings_configuration_types/OwnerSettingsConfigurationTypes';

/** Original render-time session read, property context auto-selection/fallback and simulated save. No property mutation, form reset on selection, timer cancellation or delivery side effects added. */
export function useOwnerSettingsConfiguration() {
  const user = typeof window !== 'undefined' ? getSession() : null;
  const { properties, selectedPropertyId, setSelectedPropertyId } = useOwnerPropertyContext();

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<OwnerSettingsConfigurationValues>({ ...OWNER_SETTINGS_CONFIGURATION_DEFAULTS });

  // Auto-select first property if "all" is selected
  useEffect(() => {
    if (selectedPropertyId === 'all' && properties.length > 0) {
      if (properties[0]?.id) {
        setSelectedPropertyId(properties[0].id);
      }
    }
  }, [selectedPropertyId, properties, setSelectedPropertyId]);

  const property = properties.find(p => p.id === selectedPropertyId) || properties[0];

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!property) return;
    setSaving(true);
    setSuccess(false);
    
    // Simulate API update delay
    setTimeout(() => {
      setSaving(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), OWNER_SETTINGS_CONFIGURATION_SUCCESS_DELAY_MS);
    }, OWNER_SETTINGS_CONFIGURATION_SAVE_DELAY_MS);
  };

  return { user, property, properties, formData, setFormData, saving, success, handleSave };
}
