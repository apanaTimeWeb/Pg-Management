// @ts-nocheck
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

export interface SuperadminSettingsConfigurationFormProps {
  settings: SuperadminSettingsConfigurationData;
  setSettings: (settings: SuperadminSettingsConfigurationData) => void;
  handleSave: (e: React.FormEvent) => void;
  saving: boolean;
}

export interface SuperadminSettingsConfigurationDataSyncProps {
  handleExport: () => void;
  handleImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isImporting: boolean;
}
