'use client';

import { Search } from 'lucide-react';

/** Original uncontrolled search input, no search behavior. */
export function OwnerNavigationGlobalSearch() {
  return (
            <div className="relative max-w-md w-full ml-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-white/50" />
              </div>
              <input data-testid="owner_navigation-header-search"
                type="text"
                placeholder="Global Search..."
                className="block w-full pl-10 pr-3 py-2 border border-white/20 rounded-xl leading-5 bg-card/10 text-white placeholder-white/50 focus:outline-none focus:bg-card/20 focus:ring-0 sm:text-sm transition-colors"
              />
            </div>
  );
}
