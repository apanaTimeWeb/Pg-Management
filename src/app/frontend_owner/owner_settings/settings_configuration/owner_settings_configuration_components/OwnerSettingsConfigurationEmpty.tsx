import { Building2 } from 'lucide-react';

/** Original no-properties state, including while context has no properties. */
export function OwnerSettingsConfigurationEmpty() {
  return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Building2 className="w-16 h-16 text-secondary opacity-30 mb-4" />
        <h2 className="text-xl font-bold text-primary mb-2">No Properties Found</h2>
        <p className="text-secondary max-w-md">
          You need to add a property first before configuring settings.
        </p>
      </div>
  );
}
