'use client';

import { useOwnerSettingsConfiguration } from '../owner_settings_configuration_hooks/useOwnerSettingsConfiguration';
import { OwnerSettingsConfigurationHeader } from './OwnerSettingsConfigurationHeader';
import { OwnerSettingsConfigurationFinancialRules } from './OwnerSettingsConfigurationFinancialRules';
import { OwnerSettingsConfigurationOperationalRules } from './OwnerSettingsConfigurationOperationalRules';
import { OwnerSettingsConfigurationSave } from './OwnerSettingsConfigurationSave';
import { OwnerSettingsConfigurationPropertySnapshot } from './OwnerSettingsConfigurationPropertySnapshot';
import { OwnerSettingsConfigurationAdminAccess } from './OwnerSettingsConfigurationAdminAccess';
import { OwnerSettingsConfigurationEmpty } from './OwnerSettingsConfigurationEmpty';

/** Compose the existing property-context simulation and preserve its original empty condition. */
export function OwnerSettingsConfigurationMain() {
  const { user, property, properties, formData, setFormData, saving, success, handleSave } = useOwnerSettingsConfiguration();

  if (!property && properties.length === 0) return <OwnerSettingsConfigurationEmpty />;

  return (
    <div className="space-y-6 pb-20">
      <OwnerSettingsConfigurationHeader propertyName={property?.name} />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <form onSubmit={handleSave} className="space-y-6">
            <OwnerSettingsConfigurationFinancialRules formData={formData} onFormChange={setFormData} />
            <OwnerSettingsConfigurationOperationalRules formData={formData} onFormChange={setFormData} />
            <OwnerSettingsConfigurationSave saving={saving} success={success} />
          </form>
        </div>
        <div className="xl:col-span-1 space-y-6">
          <OwnerSettingsConfigurationPropertySnapshot property={property} />
          <OwnerSettingsConfigurationAdminAccess ownerName={user?.name} />
        </div>
      </div>
    </div>
  );
}
