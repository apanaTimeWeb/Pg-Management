'use client';

import type { OwnerNavigationDesktopHeaderProps } from '../owner_navigation_types/OwnerNavigationHeaderTypes';
import { OwnerNavigationPropertySelector } from './OwnerNavigationPropertySelector';
import { OwnerNavigationGlobalSearch } from './OwnerNavigationGlobalSearch';
import { OwnerNavigationHeaderActions } from './OwnerNavigationHeaderActions';
import { OwnerNavigationDesktopProfileMenu } from './OwnerNavigationDesktopProfileMenu';

/** Compose existing desktop header sections without changing wrappers or ordering. */
export function OwnerNavigationDesktopHeader({ user, isProfileMenuOpen, onProfileMenuChange, onLogout, properties, selectedPropertyId, isPropertyMenuOpen, onPropertyMenuChange, onSelectProperty }: OwnerNavigationDesktopHeaderProps) {
  return (
        <header
          className="hidden md:flex h-16 items-center px-6 justify-between shrink-0 sticky top-0 z-20 shadow-md"
          style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
        >
          {/* Left Side: Property Selector & Search */}
          <div className="flex items-center gap-4 flex-1">
            {/* Property Selector */}
            <OwnerNavigationPropertySelector properties={properties} selectedPropertyId={selectedPropertyId} isPropertyMenuOpen={isPropertyMenuOpen} onPropertyMenuChange={onPropertyMenuChange} onSelectProperty={onSelectProperty} />

            {/* Global Search */}
            <OwnerNavigationGlobalSearch />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <OwnerNavigationHeaderActions />

            {/* Profile Dropdown */}
            <OwnerNavigationDesktopProfileMenu user={user} isProfileMenuOpen={isProfileMenuOpen} onProfileMenuChange={onProfileMenuChange} onLogout={onLogout} />
          </div>
        </header>
  );
}
