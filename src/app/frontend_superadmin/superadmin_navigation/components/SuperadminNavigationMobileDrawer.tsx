// RESPONSIBILITY: Native modal navigation drawer with focus trapping and restoration.
'use client';
import { useEffect, useRef } from 'react';
import { SuperadminNavigationSidebar } from '@/app/frontend_superadmin/superadmin_navigation/components/SuperadminNavigationSidebar';

export function SuperadminNavigationMobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
    return () => { if (element.open) element.close(); };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => { if (media.matches) onClose(); };
    media.addEventListener('change', closeOnDesktop);
    closeOnDesktop();
    return () => media.removeEventListener('change', closeOnDesktop);
  }, [open, onClose]);
  return <dialog ref={dialog} aria-label="Mobile navigation" onCancel={event => { event.preventDefault(); onClose(); }} className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-full border-r border-border bg-sidebar p-0 text-text-primary">
    <SuperadminNavigationSidebar mobile onNavigate={onClose} />
  </dialog>;
}
