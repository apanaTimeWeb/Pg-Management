// RESPONSIBILITY: Responsive header, profile, theme, language and safe navigation shortcuts.
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Menu, Moon, Sun, User, LogOut, Bell, AlertCircle, LifeBuoy, Search, ChevronDown } from 'lucide-react';
import { useSuperadminI18n } from '@/app/frontend_superadmin/SuperadminI18n';
import { superadminNavigationItems, superadminNavigationProfileHref, superadminNavigationSupportHref, superadminNavigationAuditHref, superadminNavigationCommunicationHref } from '@/app/frontend_superadmin/superadmin_navigation/config/superadmin_navigation.config';
import { superadminNavigationPathMatches } from '@/app/frontend_superadmin/superadmin_navigation/utils/superadminNavigationMatch';
import type { SuperadminNavigationHeaderProps } from '@/app/frontend_superadmin/superadmin_navigation/types/SuperadminNavigation.types';

export function SuperadminNavigationHeader({ adminName, onLogout, onOpenNavigation }: SuperadminNavigationHeaderProps) {
  const pathname = usePathname();
  const { lang, setLang, t } = useSuperadminI18n();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { const timeout = window.setTimeout(() => setDebounced(search.trim()), 300); return () => window.clearTimeout(timeout); }, [search]);
  const searchReady = search.trim() === debounced;
  const matches = searchReady && debounced ? superadminNavigationItems.filter(item => item.name.toLowerCase().includes(debounced.toLowerCase())) : [];
  const active = superadminNavigationItems.find(item => superadminNavigationPathMatches(pathname, item.href));
  const control = 'flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-md px-2 hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page';
  return <header className="sticky top-0 z-20 flex min-h-16 flex-wrap items-center justify-between gap-2 border-b border-border bg-header px-3 py-2 text-text-primary md:px-4">
    <div className="flex min-w-0 items-center gap-2">
      <button type="button" onClick={onOpenNavigation} aria-label="Open navigation" className={control + ' md:hidden'}><Menu size={18}  aria-hidden="true"/></button>
      <span className="text-sm font-semibold">{active?.name ?? 'Superadmin'}</span>
    </div>
    <div className="relative hidden min-w-0 flex-1 lg:block">
      <label className="sr-only" htmlFor="superadmin-navigation-search">Search navigation</label>
      <div className="flex items-center gap-2 rounded-md border border-border bg-input px-3"><Search size={18} aria-hidden="true" /><input id="superadmin-navigation-search" value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => { if (event.key === 'Escape') setSearch(''); }} placeholder="Search PG, owners, users, billing or tickets…" className="min-h-10 w-full bg-input text-sm text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" /></div>
      {!!search.trim() && <div className="absolute top-full z-40 mt-2 w-full rounded-lg border border-border bg-card p-2 shadow-lg">
        <p role="status" className="p-2 text-xs text-text-secondary">Navigation results only. Business record search is not connected.</p>
        {matches.map(item => <Link key={item.key} href={item.href} onClick={() => setSearch('')} className="block min-h-[44px] rounded-md p-2 hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{item.name}</Link>)}
        {!searchReady && <p role="status" className="p-2 text-sm text-text-secondary">Searching navigation…</p>}
        {searchReady && debounced && !matches.length && <p className="p-2 text-sm">No matching destination.</p>}
      </div>}
    </div>
    <div className="flex flex-wrap items-center gap-1">
      {[
        { label: 'System alerts', icon: AlertCircle, href: superadminNavigationAuditHref, message: 'Live alert feed is not connected.', action: 'Open audit and security' },
        { label: 'Support hub', icon: LifeBuoy, href: superadminNavigationSupportHref, message: 'Manage support tickets.', action: 'Open helpdesk' },
        { label: 'Notifications', icon: Bell, href: superadminNavigationCommunicationHref, message: 'Live notification feed is not connected.', action: 'Open communications' },
      ].map(item => <details key={item.label} className="relative" onKeyDown={event => { if (event.key === 'Escape') { event.currentTarget.open = false; event.currentTarget.querySelector('summary')?.focus(); } }}>
        <summary aria-label={item.label} title={item.label} className={control + ' cursor-pointer list-none'}><item.icon size={18} aria-hidden="true" /></summary>
        <div className="absolute right-0 z-40 mt-2 w-56 max-w-[calc(100vw-2rem)] rounded-lg border border-border bg-card p-3 shadow-lg">
          <p className="font-semibold">{item.label}</p>
          <p className="mt-2 text-sm text-text-secondary">{item.message}</p>
          <Link href={item.href} onClick={event => { const details = event.currentTarget.closest('details'); if (details) details.open = false; }} className="mt-2 block min-h-[44px] rounded-md p-2 hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{item.action}</Link>
        </div>
      </details>)}
      {mounted && <button type="button" className={control} aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>{resolvedTheme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}</button>}
      <button type="button" className={control} aria-label="Switch language" onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}>{lang === 'en' ? 'EN' : 'HI'}</button>
      <details className="relative" onKeyDown={event => { if (event.key === 'Escape') { event.currentTarget.open = false; event.currentTarget.querySelector('summary')?.focus(); } }}>
        <summary className={control + ' cursor-pointer list-none'} aria-label="Profile menu"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-subtle font-semibold">{adminName.charAt(0).toUpperCase() || 'S'}</span><ChevronDown size={18} aria-hidden="true" /></summary>
        <div className="absolute right-0 z-40 mt-2 w-56 rounded-lg border border-border bg-card p-2 shadow-lg">
          <p className="truncate p-2 font-semibold">{adminName || 'Superadmin'}</p>
          <p className="px-2 text-xs text-text-secondary">System Administrator</p>
          <Link href={superadminNavigationProfileHref} onClick={event => { const details = event.currentTarget.closest('details'); if (details) details.open = false; }} className="flex min-h-[44px] items-center gap-2 rounded-md px-2 hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><User size={18} /> My Profile</Link>
          <button type="button" onClick={event => { const details = event.currentTarget.closest('details'); if (details) details.open = false; onLogout(); }} className="flex min-h-[44px] w-full items-center gap-2 rounded-md px-2 hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><LogOut size={18} /> {t('logout')}</button>
        </div>
      </details>
    </div>
  </header>;
}
