'use client';

import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { OwnerNavigationGroupConfig, OwnerNavigationItemProps } from '../owner_navigation_types/OwnerNavigationTypes';
import { isOwnerNavigationSubItemActive } from '../owner_navigation_utilities/OwnerNavigationActiveState';

/** Original expandable group presentation; parent owns expansion and routing. */
export function OwnerNavigationGroup({ item, pathname, complaintView, isOpen, isActive, onToggle, setIsMobileMenuOpen }: { item: OwnerNavigationGroupConfig; pathname: string; complaintView?: OwnerNavigationItemProps['complaintView']; isOpen: boolean; isActive: boolean | undefined; onToggle: () => void; setIsMobileMenuOpen: (open: boolean) => void }) {
  return (
      <div className="mb-1">
         <button
           data-testid={`owner_navigation-group-${item.key}`}
           onClick={onToggle}
          className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold motion-safe:transition-all ${
            isActive || isOpen
              ? 'text-white'
              : 'text-secondary hover:bg-page hover:text-primary'
          }`}
          style={isActive || isOpen ? { background: '#2D7D9A' } : {}}
        >
          <div className="flex items-center gap-3">
            <item.icon className={`w-4 h-4 ${isActive || isOpen ? 'text-white' : 'text-secondary'}`} />
            {item.label}
          </div>
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
        
        {isOpen && (
          <div className="mt-1 pl-4 space-y-1">
            {item.subItems.map((sub) => {
              const isSubActive = isOwnerNavigationSubItemActive(item, sub, pathname, complaintView);
              return (
                <Link
                  key={sub.href}
                  data-testid={`owner_navigation-child-${item.key}-${sub.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  href={sub.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-semibold motion-safe:transition-all ${
                    isSubActive
                      ? 'text-[#F5A623] bg-card/5'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${isSubActive ? 'bg-[#F5A623]' : 'bg-secondary'}`} />
                  {sub.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
  );
}
