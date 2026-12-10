import type { Dispatch, SetStateAction } from 'react';

/** Existing local form values only; not a property update payload. */
export interface OwnerSettingsConfigurationValues {
  lateFine: number;
  dueDate: number;
  nightEntryTime: string;
  noticeDays: number;
}

export interface OwnerSettingsConfigurationFormProps {
  formData: OwnerSettingsConfigurationValues;
  onFormChange: Dispatch<SetStateAction<OwnerSettingsConfigurationValues>>;
}
