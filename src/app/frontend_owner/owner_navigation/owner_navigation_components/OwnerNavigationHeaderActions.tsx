'use client';

import { MessageSquare, Plus } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { OwnerNavigationNotificationBell } from './OwnerNavigationNotificationBell';

/** Retain notification bell, inert Messages/Quick Add, separator and ThemeToggle. */
export function OwnerNavigationHeaderActions() {
  return (
    <>
            <OwnerNavigationNotificationBell />
            <button data-testid="owner_navigation-header-messages" className="p-2 text-white/80 hover:text-white hover:bg-card/10 rounded-full transition-colors" title="Messages">
              <MessageSquare className="w-5 h-5" />
            </button>
            
            <button data-testid="owner_navigation-header-quick-add" className="flex items-center gap-1.5 bg-[#F5A623] hover:bg-[#E09612] text-white px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ml-2 shadow-sm" title="Quick Add">
              <Plus className="w-4 h-4" />
              <span>Quick Add</span>
            </button>

            <div className="h-6 w-px bg-card/20 mx-1"></div>
            
            <ThemeToggle />
    </>
  );
}
