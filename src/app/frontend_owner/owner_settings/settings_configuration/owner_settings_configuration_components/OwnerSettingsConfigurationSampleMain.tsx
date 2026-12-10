'use client';

import { useState } from 'react';
import type { OwnerSettingsSampleTab } from '../owner_settings_configuration_types/OwnerSettingsConfigurationSampleTypes';
import { OwnerSettingsConfigurationSampleHeader } from './OwnerSettingsConfigurationSampleHeader';
import { OwnerSettingsConfigurationSampleNavigation } from './OwnerSettingsConfigurationSampleNavigation';
import { OwnerSettingsConfigurationSampleGeneral } from './OwnerSettingsConfigurationSampleGeneral';
import { OwnerSettingsConfigurationSampleFees } from './OwnerSettingsConfigurationSampleFees';
import { OwnerSettingsConfigurationSampleRules } from './OwnerSettingsConfigurationSampleRules';
import { OwnerSettingsConfigurationSamplePlaceholder } from './OwnerSettingsConfigurationSamplePlaceholder';

/** Original sample tab selection; unmounted uncontrolled fields reset when revisiting a tab. */
export function OwnerSettingsConfigurationSampleMain() {
  const [activeTab, setActiveTab] = useState<OwnerSettingsSampleTab>('general');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-full space-y-6">
      <OwnerSettingsConfigurationSampleHeader />
      <div className="flex flex-col lg:flex-row gap-6">
        <OwnerSettingsConfigurationSampleNavigation activeTab={activeTab} setActiveTab={setActiveTab} isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <div className="flex-1 bg-card rounded-2xl shadow-sm border border-border/50 p-5 md:p-8 min-h-[600px]">
          {activeTab === 'general' ? <OwnerSettingsConfigurationSampleGeneral /> : activeTab === 'fees' ? <OwnerSettingsConfigurationSampleFees /> : activeTab === 'rules' ? <OwnerSettingsConfigurationSampleRules /> : <OwnerSettingsConfigurationSamplePlaceholder activeTab={activeTab} />}
        </div>
      </div>
    </div>
  );
}
