import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_INVENTORY_DOMAIN_LINKS } from './owner_inventory_constants/OwnerInventoryNavigation';

/** Pure domain navigation shell; leaf routes own all business rendering. */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4">
    <nav aria-label="Inventory views" className="flex flex-wrap gap-2 border-b border-border pb-3">
      {OWNER_INVENTORY_DOMAIN_LINKS.map(({ href, label }) => <Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}
    </nav>
    {children}
  </div>;
}
