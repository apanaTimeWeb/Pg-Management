'use client';

// RESPONSIBILITY: Renders the OwnerStaffDirectoryTeamMain component. Receives data via props/hooks.

import { useState, useEffect } from 'react';
import { UserPlus } from 'lucide-react';
import Link from 'next/link';

import { ownerStaffDirectoryHost as api } from '@/app/frontend_owner/owner_staff/staff_directory/api/owner_staff_directory.host';
import { useOwnerStaffDirectoryActiveOwner } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryActiveOwner';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';
import { Pagination } from '@/components/ui/Pagination';
import { useOwnerStaffDirectoryTeamQuery } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryTeamQuery';

import type { TeamMember, StaffRoleType } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';

import { OwnerStaffDirectoryTeamCard } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryTeamCard';
import { OwnerStaffDirectoryTeamFilters } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryTeamFilters';

export function OwnerStaffDirectoryTeamMain() {
  const ownerId = useOwnerStaffDirectoryActiveOwner();
  if (!ownerId) return <p className="p-6 text-secondary">Owner access required.</p>;
  return <OwnerStaffDirectoryTeamContent key={ownerId} ownerId={ownerId} />;
}

/** Owner-keyed transient state: never reuse another owner's search or page. */
function OwnerStaffDirectoryTeamContent({ ownerId }: { ownerId: string }) {
  const { properties, selectedPropertyId, setSelectedPropertyId } = useOwnerPropertyContext();

  const [result, setResult] = useState<{ ownerId: string; members: TeamMember[] } | null>(null);
  const current = ownerId && result?.ownerId === ownerId ? result : null;
  const team = current?.members ?? [];
  const loading = !!ownerId && !current;
  const { page: currentPage, setPage: setCurrentPage, search: searchQuery, setSearch: setSearchQuery, debouncedSearch } = useOwnerStaffDirectoryTeamQuery();
  const [roleFilter, setRoleFilter] = useState<StaffRoleType | 'all'>('all');

  // Read only for the observed owner; mismatched snapshots never render.
  useEffect(() => {
    if (!ownerId) { setResult(null); return; }
    setResult({ ownerId, members: api.listByOwner(ownerId) });
  }, [ownerId]);

  const ownedProperties = properties.filter(p => p.ownerId === ownerId && !p.isDeleted);
  const propertyFilter = ownedProperties.some(p => p.id === selectedPropertyId) ? selectedPropertyId : 'all';
  const filteredTeam = team.filter(member => {
    // Search match
    const matchSearch = (member.user.name ?? '').toLowerCase().includes(debouncedSearch.toLowerCase()) || 
                        (member.user.phone?.includes(debouncedSearch) ?? false);
    
    // Role match
    const matchRole = roleFilter === 'all' || member.profile.staffType === roleFilter;
    
    // Property match (if 'all', ignore. Else check if assignedPropertyIds includes selectedPropertyId)
    const matchProperty = propertyFilter === 'all' || (member.user.assignedPropertyIds?.includes(propertyFilter) ?? false);

    return matchSearch && matchRole && matchProperty;
  });

  // Pagination
  const itemsPerPage = 9;

  // Property/role changes reset pagination; owner-keyed remount resets all private query state.
  useEffect(() => { setCurrentPage(1); }, [roleFilter, propertyFilter, setCurrentPage]);

  const totalPages = Math.ceil(filteredTeam.length / itemsPerPage);
  const safePage = Number.isSafeInteger(currentPage) ? Math.max(1, Math.min(currentPage, totalPages || 1)) : 1;
  const paginatedData = filteredTeam.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-text-primary">Team Directory</h1>
          <p className="text-sm text-secondary">Manage your PG managers and cooks.</p>
        </div>
        <Link 
          href={OWNER_STAFF_DIRECTORY_ROUTES.create}
          className="bg-primary-subtle border border-primary text-text-primary px-4 py-2 rounded-md font-medium hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 text-sm shadow-md justify-center"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Team Member</span>
        </Link>
      </div>

      <OwnerStaffDirectoryTeamFilters searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedPropertyId={propertyFilter} setSelectedPropertyId={setSelectedPropertyId} properties={ownedProperties} roleFilter={roleFilter} setRoleFilter={setRoleFilter} />

      {loading ? (
        <div role="status" aria-label="Loading team members" aria-busy="true" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={`fallback-${i}`} aria-hidden="true" className="h-48 bg-skeleton-base border border-border rounded-lg motion-safe:animate-pulse"></div>)}
        </div>
      ) : filteredTeam.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-card border border-border rounded-lg text-center">
          <UserPlus className="w-12 h-12 text-secondary mb-4" />
          <h3 role="status" className="text-lg font-semibold text-text-primary mb-1">No Team Members Found</h3>
          <p className="text-secondary text-sm max-w-sm mb-6">
            You don't have any staff matching these filters. Add a manager or staff member to get started.
          </p>
          <Link href={OWNER_STAFF_DIRECTORY_ROUTES.create} className="text-text-primary text-sm font-medium hover:underline">
            + Create Profile
          </Link>
        </div>
      ) : (
        <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedData.map(member => <OwnerStaffDirectoryTeamCard key={member.user.id} member={member} />)}
        </div>
        {totalPages > 1 && (
          <div className="mt-4">
            <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
        </>
      )}
    </div>
  );
}
