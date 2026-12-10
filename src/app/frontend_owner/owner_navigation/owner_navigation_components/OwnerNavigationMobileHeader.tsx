'use client';

import { Building, Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import type { OwnerNavigationMobileHeaderProps } from '../owner_navigation_types/OwnerNavigationHeaderTypes';
import { OwnerNavigationMobileProfileMenu } from './OwnerNavigationMobileProfileMenu';

/** Preserve mobile brand, sidebar trigger and ThemeToggle order. */
export function OwnerNavigationMobileHeader({ user, isProfileMenuOpen, onProfileMenuChange, onLogout, onOpenSidebar }: OwnerNavigationMobileHeaderProps) {
  return (
      <div
        className="md:hidden flex items-center justify-between p-3 shrink-0 sticky top-0 z-50 shadow-md"
        style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
      >
        <div className="flex items-center gap-2">
          <button data-testid="owner_navigation-mobile-sidebar-open" onClick={onOpenSidebar} className="text-white p-1.5 hover:bg-white/20 rounded-lg transition-colors focus:outline-none active:bg-white/30">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-1.5 font-bold text-white">
            <Building className="text-[#F5A623] w-5 h-5" />
            <span className="text-lg">Smart<span style={{ color: '#F5A623' }}>PG</span></span>
          </div>
        </div>
        <div className="flex items-center gap-3 relative">
          <ThemeToggle />
          
           <OwnerNavigationMobileProfileMenu user={user} isProfileMenuOpen={isProfileMenuOpen} onProfileMenuChange={onProfileMenuChange} onLogout={onLogout} />
        </div>
      </div>
  );
}
