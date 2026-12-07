// RESPONSIBILITY: Renders the SuperadminOwnersDirectoryFilters component.
import React from 'react';
import { Search } from 'lucide-react';

import { SUPER_ADMIN_OWNERS_STATUS_FILTERS } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/constants/superadmin_owners_directory.constants';

import type { SuperadminOwnersDirectoryFiltersProps } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/superadmin_owners_directory.types';

export const SuperadminOwnersDirectoryFilters: React.FC<SuperadminOwnersDirectoryFiltersProps> = ({
  statusFilter,
  setStatusFilter,
  search,
  setSearch
}) => {
  return (
    <div className="p-4 border-b border flex flex-col sm:flex-row gap-4 justify-between items-center bg-card rounded-t-[var(--radius-lg,12px)]">
      <div className="flex gap-2 flex-wrap">
        {SUPER_ADMIN_OWNERS_STATUS_FILTERS.map(f => (
          <button 
            key={f}
            type="button" aria-pressed={statusFilter === f} 
            onClick={() => setStatusFilter(f)}
            className={`px-3 py-1.5 text-sm font-medium rounded-[var(--radius-full,999px)] motion-safe:transition-colors ${statusFilter === f ? 'bg-primary-subtle text-text-primary' : 'bg-page text-text-secondary hover:bg-border'}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="relative w-full sm:w-72">
        <Search className="w-4 h-4 absolute left-3 top-2.5 text-text-secondary" />
        <input 
          type="text" 
          aria-label="Search owners" placeholder="Search by name, business, email..." 
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-input border border pl-9 pr-4 py-2 rounded-md text-sm text-text-primary focus:outline-none focus:border-border-focus focus:ring-1 focus:ring-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        />
      </div>
    </div>
  );
};
