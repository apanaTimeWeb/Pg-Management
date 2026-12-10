import type { OwnerSettingsConfigurationValues } from '../owner_settings_configuration_types/OwnerSettingsConfigurationTypes';

/** Original local defaults, independent of stored property records and sample inputs. */
export const OWNER_SETTINGS_CONFIGURATION_DEFAULTS: OwnerSettingsConfigurationValues = {
  lateFine: 50,
  dueDate: 5,
  nightEntryTime: '22:00',
  noticeDays: 30,
};

export const OWNER_SETTINGS_CONFIGURATION_SAVE_DELAY_MS = 800;
export const OWNER_SETTINGS_CONFIGURATION_SUCCESS_DELAY_MS = 3000;
