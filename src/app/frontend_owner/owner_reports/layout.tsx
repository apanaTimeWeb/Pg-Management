import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_REPORTS_DOMAIN_LINKS } from './owner_reports_constants/OwnerReportsNavigation';

/** Navigation-only domain shell; the two independent leaves own their business state. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-4">
      <nav aria-label="Reports" className="flex flex-wrap gap-2 border-b border-border pb-3">
        {OWNER_REPORTS_DOMAIN_LINKS.map(({ key, label, href }) => (
          <Link key={key} data-testid={`owner_reports-layout-${key}`} className="rounded-md px-4 py-2 text-text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus-ring" href={href}>{label}</Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
