import { Phone, Mail } from 'lucide-react';
import type { TeamMember } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';

/** Existing staff details profile presentation; no mutations. */
export function OwnerStaffDirectoryDetailsProfile({ member }: { member: TeamMember }) {
  return (
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow motion-safe:duration-300">
        {/* Accent Strip */}
        <div className="h-24 bg-primary-subtle border-b border-primary/20 relative overflow-hidden flex items-end">
           {/* Abstract subtle shape */}
           <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-primary/5 rounded-full blur-xl"></div>
        </div>
        
        <div className="px-8 pb-8 relative flex flex-col sm:flex-row gap-6 items-start sm:items-end -mt-10">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full border-4 border-bg-card shadow-sm bg-primary-subtle flex items-center justify-center relative shrink-0 z-10">
            <span className="text-3xl font-bold text-primary tracking-tight">
              {member.user.name.substring(0, 2).toUpperCase()}
            </span>
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-success border-2 border-bg-card rounded-full"></div>
          </div>
          
          {/* Main Info */}
          <div className="flex-1 pb-1">
            <h2 className="text-[22px] font-bold text-primary">{member.user.name}</h2>
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold bg-primary-subtle text-primary capitalize">
                {member.profile.staffType}
              </div>
              <div className="flex items-center gap-1.5 text-[14px] text-secondary">
                <Phone className="w-4 h-4" /> {member.user.phone || 'N/A'}
              </div>
              <div className="flex items-center gap-1.5 text-[14px] text-secondary">
                <Mail className="w-4 h-4" /> {member.user.email}
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
