import { Smartphone } from 'lucide-react';

/** Existing 2FA section; Enable remains unwired. */
export function OwnerProfileDetailsTwoFactor() {
  return (
                  <div className="p-5 border border-border/50 rounded-2xl bg-page/50">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                          <Smartphone className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-primary">Two-Factor Authentication (2FA)</h3>
                          <p className="text-xs text-[var(--text-disabled)]">Add additional security to your account using OTP.</p>
                        </div>
                      </div>
                      <button data-testid="owner_profile_details-twofa-enable" className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg text-sm hover:bg-green-700 transition-colors">
                        Enable 2FA
                      </button>
                    </div>
                  </div>
  );
}
