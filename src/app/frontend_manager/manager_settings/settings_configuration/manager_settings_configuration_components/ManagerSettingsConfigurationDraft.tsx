// @ts-nocheck
'use client';
import { useManagerSettingsConfiguration } from '@/app/frontend_manager/manager_settings/settings_configuration/manager_settings_configuration_hooks/useManagerSettingsConfiguration';
import ManagerSettingsConfigurationProfileFields from '@/app/frontend_manager/manager_settings/settings_configuration/manager_settings_configuration_components/ManagerSettingsConfigurationProfileFields';
import ManagerSettingsConfigurationPropertyRules from '@/app/frontend_manager/manager_settings/settings_configuration/manager_settings_configuration_components/ManagerSettingsConfigurationPropertyRules';
import ManagerSettingsConfigurationNotificationPreferences from '@/app/frontend_manager/manager_settings/settings_configuration/manager_settings_configuration_components/ManagerSettingsConfigurationNotificationPreferences';
import ManagerSettingsConfigurationSave from '@/app/frontend_manager/manager_settings/settings_configuration/manager_settings_configuration_components/ManagerSettingsConfigurationSave';

export function ManagerSettingsConfigurationDraft() {
  const { 
    user, 
    loading, 
    gateTiming, setGateTiming, 
    visitorAllowed, setVisitorAllowed, 
    notifications, setNotifications, 
    handleSave 
  } = useManagerSettingsConfiguration();

  if (loading) {
    return <div className="p-6 text-secondary motion-safe:animate-pulse">Loading settings...</div>;
  }

  return (
    <div className="space-y-6 pb-20 animate-fade-in w-full">
      <div>
        <h1 className="text-2xl font-bold text-primary tracking-tight">Settings & Preferences</h1>
        <p className="text-sm text-secondary mt-1">Manage your profile, notifications, and property rules.</p>
      </div>

      {/* Profile Settings */}
<ManagerSettingsConfigurationProfileFields user={user} />

      {/* Property Rules */}
<ManagerSettingsConfigurationPropertyRules {...{ gateTiming, setGateTiming, visitorAllowed, setVisitorAllowed }} />

      {/* Notifications */}
<ManagerSettingsConfigurationNotificationPreferences {...{ notifications, setNotifications }} />

<ManagerSettingsConfigurationSave handleSave={handleSave} />
    </div>
  );
}
