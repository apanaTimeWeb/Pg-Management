'use client';

import { Search } from 'lucide-react';
import type { StaffRoleType } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';

type Props = {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedPropertyId: string;
  setSelectedPropertyId: (id: string) => void;
  properties: { id: string; name: string }[];
  roleFilter: StaffRoleType | 'all';
  setRoleFilter: (role: StaffRoleType | 'all') => void;
};

/** Existing directory filter controls; owning main retains all state. */
export function OwnerStaffDirectoryTeamFilters({ searchQuery, setSearchQuery, selectedPropertyId, setSelectedPropertyId, properties, roleFilter, setRoleFilter }: Props) {
  return (
      <div className="flex flex-col md:flex-row gap-4 bg-card p-4 border border-border rounded-md">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search by name or phone..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-md text-sm focus:outline-none focus:border-primary text-primary motion-safe:transition-colors"
          />
        </div>
        
        <div className="flex gap-4">
          <select
            value={selectedPropertyId}
            onChange={(e) => setSelectedPropertyId(e.target.value)}
            className="bg-input border border-border rounded-md px-3 py-2 text-sm text-primary focus:outline-none focus:border-primary"
          >
            <option value="all">All Properties</option>
            {properties.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          
          <select 
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as StaffRoleType | 'all')}
            className="bg-input border border-border rounded-md px-3 py-2 text-sm text-primary focus:outline-none focus:border-primary"
          >
            <option value="all">All Roles</option>
            <option value="manager">Managers</option>
            <option value="cook">Cooks</option>
            <option value="guard">Guards</option>
            <option value="cleaner">Cleaners</option>
          </select>
        </div>
      </div>
  );
}
