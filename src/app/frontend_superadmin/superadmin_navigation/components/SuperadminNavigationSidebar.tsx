// RESPONSIBILITY: Role navigation menu, shared by desktop and mobile shell.
'use client';
import Link from 'next/link';
import { ChevronDown, ShieldAlert, X } from 'lucide-react';
import { useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useSuperadminI18n } from '@/app/frontend_superadmin/SuperadminI18n';
import { superadminNavigationGroups } from '@/app/frontend_superadmin/superadmin_navigation/config/superadmin_navigation.config';
import { superadminNavigationPathMatches, superadminNavigationLinkMatches } from '@/app/frontend_superadmin/superadmin_navigation/utils/superadminNavigationMatch';

export function SuperadminNavigationSidebar({ onNavigate, mobile = false }: { onNavigate?: () => void; mobile?: boolean }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const { t } = useSuperadminI18n();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const label = (key: string, fallback: string) => { const translated = t(key); return translated === key ? fallback : translated; };
  return (
    <nav aria-label="Superadmin navigation" className="flex h-full flex-col bg-sidebar text-text-primary">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
        <span className="flex items-center gap-2 font-semibold"><ShieldAlert size={18} aria-hidden="true" /> SmartPG Admin</span>
        {mobile && <button type="button" onClick={onNavigate} className="min-h-[44px] min-w-[44px] rounded-md hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" aria-label="Close navigation"><X size={18} className="mx-auto"  aria-hidden="true"/></button>}
      </div>
      <div className="flex-1 space-y-5 overflow-y-auto p-3">
        {superadminNavigationGroups.map(group => (
          <section key={group.label} aria-label={group.label}>
            <h2 className="mb-2 px-2 text-xs font-semibold text-text-secondary">{group.label}</h2>
            {group.items.map(item => {
              const active = superadminNavigationPathMatches(pathname, item.href);
              const open = expanded[item.key] ?? active;
              return <div key={item.key} className="mb-1">
                <div className={`flex items-center rounded-md ${active ? 'bg-primary-subtle text-text-primary' : 'hover:bg-overlay text-text-primary'}`}>
                  <Link href={item.href} onClick={onNavigate} aria-current={active ? 'page' : undefined} className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2 px-2 py-2 text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <item.icon size={18} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                    <span className="break-words">{label(item.key, item.name)}</span>
                  </Link>
                  {!!item.subItems?.length && <button type="button" aria-label={`Toggle ${item.name} submenu`} aria-expanded={open} onClick={() => setExpanded(prev => ({...prev, [item.key]: !open}))} className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><ChevronDown size={18} aria-hidden="true" className={open ? '' : '-rotate-90'} /></button>}
                </div>
                {open && item.subItems?.map(sub => <Link key={sub.key} href={sub.href} onClick={onNavigate} aria-current={superadminNavigationLinkMatches(pathname, new URLSearchParams(search.toString()), sub.href) ? 'page' : undefined} className="ml-4 flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm text-text-secondary hover:bg-overlay aria-[current=page]:bg-primary-subtle aria-[current=page]:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{label(sub.key, sub.name)}</Link>)}
              </div>;
            })}
          </section>
        ))}
      </div>
    </nav>
  );
}
