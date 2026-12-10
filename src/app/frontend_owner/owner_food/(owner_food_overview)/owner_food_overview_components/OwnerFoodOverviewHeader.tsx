'use client';

import { UtensilsCrossed, Plus } from 'lucide-react';

/** Presentation-only host header; original Menu action delegated to leaf hook. */
export function OwnerFoodOverviewHeader({ openMenu }: { openMenu: () => void }) {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <UtensilsCrossed className="w-7 h-7 text-[#F5A623]" />
            Mess & Food Management
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Plan menus, track daily meal attendance, and handle food feedback.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={openMenu}
            className="flex items-center gap-2 bg-[#F5A623] hover:bg-[#e09612] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Menu
          </button>
        </div>
      </div>
  );
}
