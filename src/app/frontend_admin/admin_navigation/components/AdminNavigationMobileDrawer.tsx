"use client";

import { useEffect, useId, useRef } from 'react';
import { AdminNavigationSidebar } from '@/app/frontend_admin/admin_navigation/components/AdminNavigationSidebar';
import type { AdminNavigationTranslate } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';

export function AdminNavigationMobileDrawer({ open, onClose, t }: {
  open: boolean; onClose: () => void; t: AdminNavigationTranslate;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);
  return (
    <dialog ref={dialog} aria-labelledby={heading} onClose={onClose}
      className="m-0 h-dvh max-h-dvh w-full max-w-sm overflow-y-auto border-r border-border bg-sidebar p-0 text-primary-text backdrop:bg-overlay">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-3">
        <h2 id={heading} className="font-semibold">{t('navigation')}</h2>
        <button type="button" onClick={onClose} className="min-h-11 rounded border border-border px-3 focus-visible:outline-2 focus-visible:outline-border-focus">{t('closeMenu')}</button>
      </div>
      <AdminNavigationSidebar t={t} onNavigate={onClose}/>
    </dialog>
  );
}
