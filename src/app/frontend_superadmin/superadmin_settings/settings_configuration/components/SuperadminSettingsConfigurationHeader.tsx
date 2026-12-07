// @ts-nocheck
// RESPONSIBILITY: Renders the SuperadminSettingsConfigurationHeader component.
import React from 'react';

import type { SuperadminSettingsConfigurationHeaderProps } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/types/SuperadminSettingsConfiguration.types';

export const SuperadminSettingsConfigurationHeader: React.FC<SuperadminSettingsConfigurationHeaderProps> = () => {
  return (
    <div className="border-b border-border pb-6">
      <h1 className="text-3xl font-bold tracking-tight text-primary">Platform Settings</h1>
      <p className="text-secondary text-sm mt-1">Configure core behaviors for the SmartPG network.</p>
    </div>
  );
};
