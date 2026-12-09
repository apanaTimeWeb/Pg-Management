'use client';

import { ShieldCheck, Utensils, Shield, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';
import type { TeamMember, StaffRoleType } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';

/** Existing staff profile summary card and legacy detail link. */
const ROLE_ICONS: Record<StaffRoleType, typeof ShieldCheck> = {
  manager: ShieldCheck,
  cook: Utensils,
  guard: Shield,
  cleaner: Sparkles
};

const ROLE_COLORS: Record<StaffRoleType, string> = {
  manager: 'text-primary bg-primary-subtle border-primary',
  cook: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
  guard: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
  cleaner: 'text-teal-500 bg-teal-500/10 border-teal-500/20'
};

export function OwnerStaffDirectoryTeamCard({ member }: { member: TeamMember }) {
            const Icon = ROLE_ICONS[member.profile.staffType];
            const colorClass = ROLE_COLORS[member.profile.staffType];
            const propsAssigned = member.user.assignedPropertyIds?.length || 0;
            const initials = member.user.name.substring(0, 2).toUpperCase();

            return (
              <div key={member.user.id} className="bg-card border border-border rounded-lg p-5 hover:border-primary-subtle motion-safe:transition-colors shadow-sm flex flex-col group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold tracking-wider border text-sm ${colorClass}`}>
                      {initials}
                    </div>
                    <div>
                      <h3 className="font-bold text-primary text-base truncate pr-2" title={member.user.name}>
                        {member.user.name}
                      </h3>
                      <div className="text-xs text-secondary">{member.user.phone}</div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${colorClass}`}>
                    <Icon className="w-3 h-3 shrink-0" />
                    <span>{member.profile.staffType}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Properties</span>
                    <span className="font-medium text-primary">{propsAssigned} Assigned</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Shift</span>
                    <span className="font-medium text-primary">{member.profile.shift}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Joined</span>
                    <span className="font-medium text-primary">{new Date(member.profile.joinDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border mt-auto">
                  <Link 
                    href={OWNER_STAFF_DIRECTORY_ROUTES.legacyTeamDetails(member.user.id)} 
                    className="text-sm font-medium text-primary hover:underline flex items-center gap-1 group-hover:translate-x-1 transition-transform w-fit"
                  >
                    View Profile &rarr;
                  </Link>
                </div>
              </div>
            );
}
