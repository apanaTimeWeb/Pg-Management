// RESPONSIBILITY: Renders the SuperadminFeatureFlagsControlsToolbar component.
import React from 'react';
import { Search, Settings2 } from 'lucide-react';

import type { SuperadminFeatureFlagsControlsToolbarProps } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/types/superadmin_feature_flags_controls.types';

export const SuperadminFeatureFlagsControlsToolbar: React.FC<SuperadminFeatureFlagsControlsToolbarProps> = ({ search, setSearch }) => {
  return (
    <div className="p-4 border-b border flex justify-between items-center bg-page rounded-t-[var(--radius-lg,12px)]">
      <div className="relative w-full sm:w-72">
        <Search className="w-4 h-4 absolute left-3 top-2.5 text-text-secondary" />
        <input 
          type="text" 
          aria-label="Find owner" placeholder="Find owner..." 
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-input border border pl-9 pr-4 py-2 rounded-md text-sm text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        />
      </div>
      <button disabled type="button" title="Unavailable: verified service or workflow required" className="flex items-center gap-2 text-sm text-text-primary font-medium bg-primary-subtle px-4 py-2 rounded-md hover:bg-overlay motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
        <Settings2 className="w-4 h-4"/> Global Defaults
      </button>
    </div>
  );
};
