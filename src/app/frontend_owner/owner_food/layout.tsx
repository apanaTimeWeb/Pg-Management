import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_FOOD_DOMAIN_LINKS } from './owner_food_constants/OwnerFoodNavigation';

/** Pure domain navigation shell; business rendering stays in leaves and overview composition. */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4">
    <nav aria-label="Food views" className="flex flex-wrap gap-2 border-b border-border pb-3">
      {OWNER_FOOD_DOMAIN_LINKS.map(({ href, label }) => <Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}
    </nav>
    {children}
  </div>;
}
