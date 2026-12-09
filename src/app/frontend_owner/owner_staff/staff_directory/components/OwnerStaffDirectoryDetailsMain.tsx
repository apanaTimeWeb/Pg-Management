'use client';

// RESPONSIBILITY: Renders the OwnerStaffDirectoryDetailsMain component. Receives data via props/hooks.

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, User } from 'lucide-react';
import Link from 'next/link';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';
import { OwnerStaffDirectoryDetailsProfile } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryDetailsProfile';
import { OwnerStaffDirectoryDetailsEmployment } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryDetailsEmployment';
import { OwnerStaffDirectoryDetailsBranches } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryDetailsBranches';
import { OwnerStaffDirectoryDetailsPermissions } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryDetailsPermissions';

import { ownerStaffDirectoryHost as teamApi } from '@/app/frontend_owner/owner_staff/staff_directory/api/owner_staff_directory.host';
import { useOwnerStaffDirectoryActiveOwner } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryActiveOwner';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';

import type { TeamMember } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';

export function OwnerStaffDirectoryDetailsMain() {
  const params = useParams();
  const router = useRouter();
  const { properties } = useOwnerPropertyContext();
  
  const ownerId = useOwnerStaffDirectoryActiveOwner();
  const id = typeof params.id === 'string' ? params.id : null;
  const [result, setResult] = useState<{ ownerId: string; id: string; member: TeamMember | null } | null>(null);
  const current = ownerId && id && result?.ownerId === ownerId && result.id === id ? result : null;
  const member = current?.member ?? null;
  const loading = !!ownerId && !!id && !current;

  // Re-read on observed owner or route changes; mismatched snapshots never render.
  useEffect(() => {
    if (!ownerId || !id) { setResult(null); return; }
    setResult({ ownerId, id, member: teamApi.getTeamMemberById(id) });
  }, [ownerId, id]);

  if (loading) {
    return (
      <div role="status" aria-label="Loading staff profile" aria-busy="true" className="flex items-center justify-center min-h-[400px]">
        <div aria-hidden="true" className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full motion-safe:animate-spin"></div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-danger-bg text-danger rounded-full flex items-center justify-center mb-4">
          <User className="w-8 h-8" />
        </div>
        <h2 role="status" className="text-xl font-bold text-text-primary mb-2">Profile Not Found</h2>
        <p className="text-secondary mb-6">This team member might have been removed.</p>
        <button onClick={() => router.push(OWNER_STAFF_DIRECTORY_ROUTES.team)} className="bg-primary-subtle border border-primary text-text-primary px-5 py-2 rounded-md font-medium">
          Back to Team
        </button>
      </div>
    );
  }

  const assignedProps = properties.filter(p => p.ownerId === ownerId && !p.isDeleted && member.user.assignedPropertyIds?.includes(p.id));

  return (
    <div className="w-full pb-20 space-y-6 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300 motion-safe:ease-in-out">
      
      {/* Breadcrumb & Navigation */}
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link aria-label="Back to Team Directory" href={OWNER_STAFF_DIRECTORY_ROUTES.team} className="p-2 border border-border rounded-full hover:bg-card motion-safe:transition-colors text-secondary hover:text-text-primary">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-[22px] font-bold text-text-primary leading-tight">Staff Profile</h1>
            <p className="text-[12px] font-medium text-secondary uppercase tracking-wider">Dashboard / Staff & Users / Profile</p>
          </div>
        </div>
      </div>

      {/* Top Banner Profile Card */}
      <OwnerStaffDirectoryDetailsProfile member={member} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Stats & Properties */}
        <div className="space-y-6">
          {/* Employment Details */}
          <OwnerStaffDirectoryDetailsEmployment member={member} />

          {/* Assigned Branches */}
          <OwnerStaffDirectoryDetailsBranches assignedProps={assignedProps} />
        </div>

        {/* Right Column: Permissions & Security */}
        <div className="space-y-6">
          <OwnerStaffDirectoryDetailsPermissions member={member} />
        </div>

      </div>
    </div>
  );
}
