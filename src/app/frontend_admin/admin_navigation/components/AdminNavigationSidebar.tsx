"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ADMIN_NAVIGATION_DOMAINS, isAdminNavigationRouteReady } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';
import type { AdminNavigationTranslate } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';

export function AdminNavigationSidebar({ t, onNavigate }: { t: AdminNavigationTranslate; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label={t('navigation')} className="space-y-4 p-3">
      <p className="font-semibold text-primary-text">{t('portal')}</p>
      <p className="text-sm text-secondary">{t('unavailable')}</p>
      {ADMIN_NAVIGATION_DOMAINS.map((domain) => (
        <details key={domain.key} className="rounded-lg border border-border bg-card">
          <summary className="min-h-11 cursor-pointer break-words px-3 py-3 font-medium text-primary-text focus-visible:outline-2 focus-visible:outline-border-focus">{t(domain.key)}</summary>
          <ul className="space-y-1 px-2 pb-2">
            {domain.leaves.map((leaf) => {
              const active = pathname === leaf.path || pathname?.startsWith(`${leaf.path}/`);
              return <li key={leaf.key}>{isAdminNavigationRouteReady(leaf.path) ? (
                <Link href={leaf.path} aria-current={active ? 'page' : undefined} onClick={onNavigate}
                  className="block min-h-11 break-words rounded px-3 py-2 text-primary-text hover:bg-primary-subtle focus-visible:outline-2 focus-visible:outline-border-focus">{t(leaf.key)}</Link>
              ) : (
                <span aria-disabled="true" className="block min-h-11 break-words rounded px-3 py-2 text-secondary">{t(leaf.key)} <span className="sr-only">— {t('unavailable')}</span></span>
              )}</li>;
            })}
          </ul>
        </details>
      ))}
    </nav>
  );
}
