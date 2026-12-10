import { Users } from 'lucide-react';

/** Original explanatory text and owner name; text is not evidence of implemented propagation. */
export function OwnerSettingsConfigurationAdminAccess({ ownerName }: { ownerName?: string }) {
  return (
          <div className="bg-gradient-to-br from-[#1a3a4a] to-[#0d1f2a] rounded-xl p-6 shadow-md text-white">
            <h3 className="text-sm font-bold text-white/80 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#F5A623]" /> Admin Access
            </h3>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              These settings apply directly to the staff application. Changing rent dates or fine amounts will instantly reflect in the manager portal for this specific branch.
            </p>
            <div className="bg-card/10 rounded-lg p-3 backdrop-blur-sm border border-white/10">
              <div className="text-xs font-bold text-white/60 mb-1">Current Logged-in Owner</div>
              <div className="text-sm font-semibold">{ownerName}</div>
            </div>
          </div>
  );
}
