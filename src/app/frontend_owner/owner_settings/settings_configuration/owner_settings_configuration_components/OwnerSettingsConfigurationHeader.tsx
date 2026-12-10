/** Original heading and property-name fallback. */
export function OwnerSettingsConfigurationHeader({ propertyName }: { propertyName?: string }) {
  return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-primary">Property Rules & Settings</h1>
          <p className="text-sm text-secondary">Configure operational rules for {propertyName || 'your PG'}</p>
        </div>
      </div>
  );
}
