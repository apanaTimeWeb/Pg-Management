import { AlertCircle, Save } from 'lucide-react';

/** Original saving/disabled and temporary success presentation. */
export function OwnerSettingsConfigurationSave({ saving, success }: { saving: boolean; success: boolean }) {
  return (
            <div className="flex items-center justify-between pt-2">
              {success ? (
                <div data-testid="owner_settings_configuration-save-success" className="text-sm font-bold text-success flex items-center gap-2 bg-success-bg px-4 py-2 rounded-md">
                  <AlertCircle className="w-4 h-4" /> Settings saved successfully!
                </div>
              ) : <div />}
              <button data-testid="owner_settings_configuration-save-submit"
                type="submit"
                disabled={saving}
                className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-hover motion-safe:transition-colors disabled:opacity-50 text-sm flex items-center gap-2 shadow-md hover:shadow-lg"
              >
                <Save className="w-5 h-5" />
                {saving ? 'Saving Changes...' : 'Save Settings'}
              </button>
            </div>
  );
}
