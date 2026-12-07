// RESPONSIBILITY: Renders the SuperadminAuditLogsFilters component.
import React from 'react';
import { Search } from 'lucide-react';

import type { SuperadminAuditLogsFiltersProps } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/types/superadmin_audit_logs.types';

export const SuperadminAuditLogsFilters: React.FC<SuperadminAuditLogsFiltersProps> = ({ search, setSearch, roleFilter, setRoleFilter, filters }) => {
  return (
    <div className="p-4 border-b border flex flex-col sm:flex-row gap-4 justify-between items-center bg-card rounded-t-[var(--radius-lg,12px)]">
      <div className="flex gap-2">
        {filters.map(f => (
          <button 
            key={f}
            type="button" aria-pressed={roleFilter === f} 
            onClick={() => setRoleFilter(f)}
            className={`px-3 py-1.5 text-sm font-medium rounded-[var(--radius-full,999px)] motion-safe:transition-colors ${roleFilter === f ? 'bg-primary-subtle text-text-primary' : 'bg-page text-text-secondary hover:bg-border'}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="relative w-full sm:w-72">
        <Search className="w-4 h-4 absolute left-3 top-2.5 text-text-secondary" />
        <input 
          type="text" 
          aria-label="Search logs" placeholder="Search logs..." 
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-input border border pl-9 pr-4 py-2 rounded-md text-sm text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        />
      </div>
    </div>
  );
};
