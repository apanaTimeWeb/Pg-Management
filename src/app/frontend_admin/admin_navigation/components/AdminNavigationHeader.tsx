"use client";

import { useId } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { AdminNavigationPropertySelector } from '@/app/frontend_admin/admin_navigation/components/AdminNavigationPropertySelector';
import type { AdminNavigationPropertyState } from '@/app/frontend_admin/admin_navigation/components/AdminNavigationPropertySelector';
import type { AdminNavigationLocale, AdminNavigationTranslate } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';

export function AdminNavigationHeader({ t, locale, setLocale, property, onMenu, onLogout }: {
  t: AdminNavigationTranslate;
  locale: AdminNavigationLocale;
  setLocale: (locale: AdminNavigationLocale) => void;
  property: AdminNavigationPropertyState;
  onMenu: () => void;
  onLogout?: () => void;
}) {
  const id = useId();
  return (
    <header className="flex flex-wrap items-start gap-3 border-b border-border bg-header p-3 text-primary-text md:p-4">
      <button type="button" onClick={onMenu} className="min-h-11 rounded border border-border px-3 md:hidden focus-visible:outline-2 focus-visible:outline-border-focus">{t('openMenu')}</button>
      <div className="min-w-0 flex-1 basis-56"><AdminNavigationPropertySelector state={property} t={t}/></div>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor={id} className="text-sm font-medium">{t('language')}</label>
        <select id={id} value={locale} onChange={(e) => { if (e.target.value === 'en' || e.target.value === 'hi') setLocale(e.target.value); }}
          className="min-h-11 rounded border border-border bg-input px-2 focus-visible:outline-2 focus-visible:outline-border-focus">
          <option value="en">{t('english')}</option><option value="hi">{t('hindi')}</option>
        </select>
        <ThemeToggle/>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        {(['search', 'messages', 'notifications', 'quickAdd'] as const).map((key) => (
          <button type="button" key={key} disabled title={t('unavailable')} className="min-h-11 rounded border border-border px-3 text-secondary">{t(key)}</button>
        ))}
        <details className="min-w-0 rounded border border-border bg-card">
          <summary className="min-h-11 cursor-pointer px-3 py-3 focus-visible:outline-2 focus-visible:outline-border-focus">{t('profile')}</summary>
          <ul className="space-y-2 px-3 pb-3 text-sm">
            {(['profile','personal','security','sessions'] as const).map((key) => <li key={key}><span aria-disabled="true" className="text-secondary">{t(key)} <span className="sr-only">— {t('unavailable')}</span></span></li>)}
            <li><button type="button" disabled={!onLogout} onClick={onLogout} className="min-h-11 rounded border border-border px-3 text-primary-text disabled:text-secondary focus-visible:outline-2 focus-visible:outline-border-focus">{t('logout')}</button></li>
          </ul>
        </details>
      </div>
    </header>
  );
}
