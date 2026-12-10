'use client';

import React from 'react';
import { Building, X } from 'lucide-react';
import { OWNER_NAVIGATION_ITEMS } from '../owner_navigation_constants/OwnerNavigationSidebarConstants';
import type { OwnerNavigationSidebarProps } from '../owner_navigation_types/OwnerNavigationTypes';
import { OwnerNavigationItem } from './OwnerNavigationItem';
import { OwnerNavigationComplaintItem } from './OwnerNavigationComplaintItem';

/** Original sidebar and mobile backdrop; visibility state remains in role host. */
export function OwnerNavigationSidebar({ pathname, isMobileMenuOpen, setIsMobileMenuOpen }: OwnerNavigationSidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`w-64 flex-col sticky top-0 h-screen shrink-0 z-50 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent ${isMobileMenuOpen ? 'flex absolute left-0 shadow-2xl' : 'hidden md:flex'}`}
       style={{ background: 'var(--bg-sidebar)', borderRight: '1px solid var(--border)' }}>
        {/* Sidebar Header */}
        <div
          className="flex items-center justify-between px-5 py-4 shrink-0 sticky top-0 z-10"
          style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-card/15 rounded-lg flex items-center justify-center border border-white/20">
              <Building className="text-[#F5A623] w-4 h-4" />
            </div>
            <span className="font-bold text-white text-base">Smart<span style={{ color: '#F5A623' }}>PG</span> <span className="font-normal text-white/60 text-xs">Admin</span></span>
          </div>
          <button data-testid="owner_navigation-sidebar-close" className="md:hidden text-white/70 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="px-3 py-4">
          {OWNER_NAVIGATION_ITEMS.map((item) => {
            const props = { item, pathname, isMobileMenuOpen, setIsMobileMenuOpen };
            return item.key === 'complaints_maintenance' ? (
              <React.Suspense key={item.key} fallback={<OwnerNavigationItem {...props} />}>
                <OwnerNavigationComplaintItem {...props} />
              </React.Suspense>
            ) : <OwnerNavigationItem key={item.key} {...props} />;
          })}
        </nav>
      </aside>
    </>
  );
}
