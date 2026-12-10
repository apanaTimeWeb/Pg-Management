import { AlertCircle } from 'lucide-react';
import type { OwnerSettingsSampleTab } from '../owner_settings_configuration_types/OwnerSettingsConfigurationSampleTypes';

/** Original placeholder for the seven non-implemented sample tabs. */
export function OwnerSettingsConfigurationSamplePlaceholder({ activeTab }: { activeTab: OwnerSettingsSampleTab }) {
  return (
          <div className="animate-in fade-in zoom-in-95 duration-500 pt-16 pb-24 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-page rounded-full flex items-center justify-center mb-4 border border-border/50">
              <AlertCircle className="w-10 h-10 text-gray-300" />
            </div>
            <h2 className="text-xl font-bold text-primary mb-2 capitalize">{activeTab.replace('_', ' ')} Settings</h2>
            <p className="text-[var(--text-disabled)] max-w-md">Customize and manage your {activeTab.replace('_', ' ')} configurations here. This section is fully modular and ready for backend integration.</p>
          </div>
  );
}
