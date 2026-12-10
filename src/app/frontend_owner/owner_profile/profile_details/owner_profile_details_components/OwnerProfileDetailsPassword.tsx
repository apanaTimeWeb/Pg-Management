import { Lock } from 'lucide-react';

/** Existing password section; Update remains unwired. */
export function OwnerProfileDetailsPassword() {
  return (
                  <div className="p-5 border border-border/50 rounded-2xl bg-page/50">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                          <Lock className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-primary">Change Password</h3>
                          <p className="text-xs text-[var(--text-disabled)]">Ensure your account uses a long, random password.</p>
                        </div>
                      </div>
                      <button data-testid="owner_profile_details-password-update" className="px-4 py-2 bg-card border border-border text-secondary font-semibold rounded-lg text-sm hover:bg-page transition-colors">
                        Update
                      </button>
                    </div>
                  </div>
  );
}
