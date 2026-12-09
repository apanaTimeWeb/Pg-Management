'use client';

import { ShieldCheck, Utensils, Shield, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';
import type { TeamMember, StaffRoleType } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';
import { maskSensitiveData, displayValue, displayStaffDate } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryDisplay';

/** Existing staff profile summary card and legacy detail link. */
const ROLE_ICONS: Record<StaffRoleType, typeof ShieldCheck> = {
  manager: ShieldCheck,
  cook: Utensils,
  guard: Shield,
  cleaner: Sparkles
};

const ROLE_COLORS: Record<StaffRoleType, string> = {
  manager: 'text-text-primary bg-primary-subtle border-primary',
  cook: 'text-text-primary bg-warning-bg border-warning',
  guard: 'text-text-primary bg-info-bg border-info',
  cleaner: 'text-text-primary bg-success-bg border-success'
};

export function OwnerStaffDirectoryTeamCard({ member }: { member: TeamMember }) {
            const Icon = ROLE_ICONS[member.profile.staffType] ?? Shield;
            const colorClass = ROLE_COLORS[member.profile.staffType] ?? 'text-text-primary bg-page border-border';
            const propsAssigned = member.user.assignedPropertyIds?.length || 0;
            const initials = displayValue(member.user.name).substring(0, 2).toUpperCase();

            return (
              <div key={member.user.id} className="bg-card border border-border rounded-lg p-5 hover:border-border-focus motion-safe:transition-colors shadow-sm flex flex-col group">
                <div className="flex flex-wrap gap-2 justify-between items-start mb-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold tracking-wider border text-sm ${colorClass}`}>
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-text-primary text-base truncate pr-2" title={displayValue(member.user.name)}>
                        {displayValue(member.user.name)}
                      </h3>
                      <div className="text-xs text-secondary">{maskSensitiveData(member.user.phone)}</div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${colorClass}`}>
                    <Icon className="w-3 h-3 shrink-0" />
                    <span>{displayValue(member.profile.staffType)}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Properties</span>
                    <span className="font-medium text-text-primary">{propsAssigned} Assigned</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Shift</span>
                    <span className="font-medium text-text-primary">{displayValue(member.profile.shift)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Joined</span>
                    <span className="font-medium text-text-primary">{displayStaffDate(member.profile.joinDate)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border mt-auto">
                  <Link 
                    href={OWNER_STAFF_DIRECTORY_ROUTES.legacyTeamDetails(member.user.id)} 
                    className="text-sm font-medium text-text-primary hover:underline flex items-center gap-1 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform w-fit"
                  >
                    View Profile &rarr;
                  </Link>
                </div>
              </div>
            );
}
