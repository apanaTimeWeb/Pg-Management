'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { OwnerNavigationItemProps } from '../owner_navigation_types/OwnerNavigationTypes';
import { resolveOwnerNavigationActiveState } from '../owner_navigation_utilities/OwnerNavigationActiveState';
import { OwnerNavigationGroup } from './OwnerNavigationGroup';

/** Own original expansion state and first-child navigation on opening; only active-child changes auto-expand. */
export function OwnerNavigationItem({ item, pathname, setIsMobileMenuOpen, complaintView }: OwnerNavigationItemProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const { hasActiveChild, isActive } = resolveOwnerNavigationActiveState(item, pathname);

  // Auto-expand if a child is active
  React.useEffect(() => {
    if (hasActiveChild) {
      setIsOpen(true);
    }
  }, [hasActiveChild]);

  if (item.subItems) {
    return <OwnerNavigationGroup item={item} pathname={pathname} complaintView={complaintView} isOpen={isOpen} isActive={isActive} setIsMobileMenuOpen={setIsMobileMenuOpen} onToggle={() => {
            if (!isOpen) {
              setIsOpen(true);
              if (item.subItems && item.subItems.length > 0) {
                router.push(item.subItems[0].href);
              }
            } else {
              setIsOpen(false);
            }
    }} />;
  }

  return (
    <div className="mb-1">
      <Link data-testid={`owner_navigation-item-${item.key}`} href={item.href} onClick={() => setIsMobileMenuOpen(false)}
        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold motion-safe:transition-all ${
          isActive
            ? 'text-white shadow-md'
            : 'text-secondary hover:bg-page hover:text-primary'
        }`}
        style={isActive ? { background: '#2D7D9A' } : {}}
      >
        <item.icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-secondary'}`} />
        {item.label}
      </Link>
    </div>
  );
}
