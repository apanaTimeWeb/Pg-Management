import { Phone, Mail } from 'lucide-react';
import type { TeamMember } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';
import { displayValue } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryDisplay';

/** Existing staff details profile presentation; no mutations. */
export function OwnerStaffDirectoryDetailsProfile({ member }: { member: TeamMember }) {
  return (
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md motion-safe:transition-shadow motion-safe:duration-300">
        {/* Accent Strip */}
        <div className="h-24 bg-primary-subtle border-b border-border relative overflow-hidden flex items-end">
           {/* Abstract subtle shape */}
           <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-primary-subtle rounded-full blur-xl"></div>
        </div>
        
        <div className="px-8 pb-8 relative flex flex-col sm:flex-row gap-6 items-start sm:items-end -mt-10">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full border-4 border-bg-card shadow-sm bg-primary-subtle flex items-center justify-center relative shrink-0 z-10">
            <span className="text-3xl font-bold text-text-primary tracking-tight">
              {displayValue(member.user.name).substring(0, 2).toUpperCase()}
            </span>
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-success border-2 border-bg-card rounded-full"></div>
          </div>
          
          {/* Main Info */}
          <div className="flex-1 min-w-0 pb-1">
            <h2 className="text-[22px] font-bold text-text-primary break-words">{displayValue(member.user.name)}</h2>
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold bg-primary-subtle text-text-primary capitalize">
                {displayValue(member.profile.staffType)}
              </div>
              <div className="flex min-w-0 items-center gap-1.5 text-sm text-secondary break-all">
                <Phone className="w-4 h-4 shrink-0" /> {displayValue(member.user.phone)}
              </div>
              <div className="flex min-w-0 items-center gap-1.5 text-sm text-secondary break-all">
                <Mail className="w-4 h-4 shrink-0" /> {displayValue(member.user.email)}
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
