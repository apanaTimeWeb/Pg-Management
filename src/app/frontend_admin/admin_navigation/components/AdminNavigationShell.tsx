"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import { AdminNavigationHeader } from '@/app/frontend_admin/admin_navigation/components/AdminNavigationHeader';
import { AdminNavigationMobileDrawer } from '@/app/frontend_admin/admin_navigation/components/AdminNavigationMobileDrawer';
import { AdminNavigationSidebar } from '@/app/frontend_admin/admin_navigation/components/AdminNavigationSidebar';
import type { AdminNavigationPropertyState } from '@/app/frontend_admin/admin_navigation/components/AdminNavigationPropertySelector';
import { ADMIN_NAVIGATION_LOCALE_EVENT, ADMIN_NAVIGATION_LOCALE_KEY, adminNavigationTranslator } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';
import type { AdminNavigationLocale } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';

// The only persisted value is a non-sensitive language preference, preserving the
// source key. A next-intl host bridge is a later integration requirement.
let memoryLocale: AdminNavigationLocale = 'en';
function readLocale(): AdminNavigationLocale {
  try {
    const saved = window.localStorage.getItem(ADMIN_NAVIGATION_LOCALE_KEY);
    return saved === 'en' || saved === 'hi' ? saved : memoryLocale;
  } catch { return memoryLocale; }
}
function subscribeLocale(notify: () => void) {
  window.addEventListener('storage', notify);
  window.addEventListener(ADMIN_NAVIGATION_LOCALE_EVENT, notify);
  return () => {
    window.removeEventListener('storage', notify);
    window.removeEventListener(ADMIN_NAVIGATION_LOCALE_EVENT, notify);
  };
}
function setLocale(locale: AdminNavigationLocale) {
  memoryLocale = locale;
  try { window.localStorage.setItem(ADMIN_NAVIGATION_LOCALE_KEY, locale); } catch { /* preference remains in memory */ }
  window.dispatchEvent(new Event(ADMIN_NAVIGATION_LOCALE_EVENT));
}
const serverLocale = (): AdminNavigationLocale => 'en';
const unavailableProperty: AdminNavigationPropertyState = { options: [], selection: null, allowAll: false, status: 'unavailable' };

// UI composition only. Not a session guard and not mounted by Batch 006 routes.
// Host callbacks are UI integration seams, not authenticated API implementations.
export function AdminNavigationShell({ children, property = unavailableProperty, onVerifiedLogout, passwordChangeRequired = false }: {
  children: ReactNode;
  property?: AdminNavigationPropertyState;
  onVerifiedLogout?: () => Promise<void>;
  passwordChangeRequired?: boolean;
}) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, serverLocale);
  const t = adminNavigationTranslator(locale);
  const [drawer, setDrawer] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ended, setEnded] = useState(false);
  const inFlight = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const logoutTitle = useId();
  const mainId = useId();
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (confirm && !node.open) node.showModal();
    if (!confirm && node.open) node.close();
  }, [confirm]);
  function requestLogout() { setFailed(false); setConfirm(true); }
  async function logout() {
    if (!onVerifiedLogout || inFlight.current) return;
    inFlight.current = true;
    setPending(true); setFailed(false);
    try {
      // Verified host must revoke the server session and clear scoped caches.
      await onVerifiedLogout();
      setEnded(true); setConfirm(false);
    } catch { setFailed(true); }
    finally { inFlight.current = false; setPending(false); }
  }
  if (ended || passwordChangeRequired) return (
    <div role="status" lang={locale} className="min-h-64 bg-page p-6 text-primary-text">
      <p>{t(ended ? 'lockedTitle' : 'passwordRequired')}</p>
    </div>
  );
  return (
    <div lang={locale} className="min-h-screen bg-page text-primary-text md:flex">
      <a href={`#${mainId}`} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-3">{t('skip')}</a>
      <aside className="hidden w-64 shrink-0 border-r border-border bg-sidebar md:block"><AdminNavigationSidebar t={t}/></aside>
      <div className="min-w-0 flex-1">
        <AdminNavigationHeader t={t} locale={locale} setLocale={setLocale} property={property} onMenu={() => setDrawer(true)} onLogout={onVerifiedLogout ? requestLogout : undefined}/>
        <main id={mainId} tabIndex={-1} className="min-w-0 p-4 md:p-6">{children}</main>
      </div>
      <AdminNavigationMobileDrawer t={t} open={drawer} onClose={() => setDrawer(false)}/>
      <dialog ref={dialog} aria-labelledby={logoutTitle} onClose={() => setConfirm(false)} onCancel={(event) => { if (inFlight.current) event.preventDefault(); }}
        className="m-auto w-full max-w-sm rounded-xl border border-border bg-card p-5 text-primary-text backdrop:bg-overlay">
        <h2 id={logoutTitle} className="text-lg font-semibold">{t('logoutConfirm')}</h2>
        <p className="my-3 text-secondary">{t('logoutDetail')}</p>
        {failed && <p role="alert" className="mb-3 text-danger">{t('logoutError')}</p>}
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" disabled={pending} onClick={() => setConfirm(false)} className="min-h-11 rounded border border-border px-3 focus-visible:outline-2 focus-visible:outline-border-focus">{t('cancel')}</button>
          <button type="button" disabled={pending || !onVerifiedLogout} onClick={() => { void logout(); }} className="min-h-11 rounded border border-border bg-primary-subtle px-3 font-semibold focus-visible:outline-2 focus-visible:outline-border-focus">{t(pending ? 'logoutPending' : 'logout')}</button>
        </div>
      </dialog>
    </div>
  );
}
