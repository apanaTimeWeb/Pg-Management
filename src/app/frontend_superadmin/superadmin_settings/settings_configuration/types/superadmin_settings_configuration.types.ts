export interface SuperadminSettingsConfigurationData {
  id: string;
  otpEnabled: boolean;
  defaultNightEntryTime: string;
  defaultNoticeDays: number;
  supportPhone: string;
  maintenanceMode: boolean;
  whatsappEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
}

export interface SuperadminSettingsConfigurationHeaderProps {}

export type SuperadminSettingsConfigurationLegacyDraft = Pick<SuperadminSettingsConfigurationData, 'otpEnabled' | 'defaultNightEntryTime' | 'defaultNoticeDays' | 'supportPhone' | 'maintenanceMode' | 'whatsappEnabled'>;

export interface SuperadminSettingsConfigurationFormProps {
  settings: SuperadminSettingsConfigurationData;
  setSettings: (settings: SuperadminSettingsConfigurationData) => void;
  handleSave: (draft: SuperadminSettingsConfigurationLegacyDraft) => void;
  saving: boolean;
}

export interface SuperadminSettingsConfigurationDataSyncProps {
  handleExport: () => void;
  handleImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isImporting: boolean;
}
