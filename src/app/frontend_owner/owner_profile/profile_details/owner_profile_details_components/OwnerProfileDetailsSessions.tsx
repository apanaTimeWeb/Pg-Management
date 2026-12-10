import { PROFILE_SESSIONS } from '../owner_profile_details_constants/OwnerProfileDetailsConstants';

/** Original three sample sessions, current badge and unwired revoke controls. */
export function OwnerProfileDetailsSessions() {
  return (
              <div className="p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-bold text-primary mb-6">Login History & Active Sessions</h2>
                
                <div className="space-y-4">
                  {PROFILE_SESSIONS.map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border border-border/50 rounded-xl hover:shadow-sm transition-shadow">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-page rounded-full">
                          <s.icon className={`w-5 h-5 ${s.color}`} />
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-sm">{s.device}</h4>
                          <p className="text-xs text-[var(--text-disabled)]">{s.loc} • {s.time}</p>
                        </div>
                      </div>
                      {i !== 0 && (
                        <button data-testid={`owner_profile_details-sessions-revoke-${i}`} className="text-sm font-semibold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors">
                          Revoke
                        </button>
                      )}
                      {i === 0 && (
                        <span data-testid="owner_profile_details-sessions-current" className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">Current</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
  );
}
