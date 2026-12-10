import { User } from 'lucide-react';

/** Existing profile heading and description. */
export function OwnerProfileDetailsHeader() {
  return (
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <User className="w-8 h-8 text-[#F5A623]" />
            My Profile & Security
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Manage your personal information, security settings, and notifications.</p>
        </div>
      </div>
  );
}
