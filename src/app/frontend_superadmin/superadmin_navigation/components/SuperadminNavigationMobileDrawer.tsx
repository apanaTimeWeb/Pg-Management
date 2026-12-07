// RESPONSIBILITY: Native modal navigation drawer with focus trapping and restoration.
'use client';
import { useEffect, useRef } from 'react';
import { SuperadminNavigationSidebar } from '@/app/frontend_superadmin/superadmin_navigation/components/SuperadminNavigationSidebar';

export function SuperadminNavigationMobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element || !open) return;
    const previous = document.activeElement;
    if (!element.open) element.showModal();
    return () => {
      if (element.open) element.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => { if (media.matches) onClose(); };
    media.addEventListener('change', closeOnDesktop);
    closeOnDesktop();
    return () => media.removeEventListener('change', closeOnDesktop);
  }, [open, onClose]);
  return <dialog ref={dialog} aria-modal="true" aria-label="Mobile navigation" onCancel={event => { event.preventDefault(); onClose(); }} className="fixed inset-y-0 start-0 m-0 h-dvh max-h-none w-72 max-w-full border-e border-border bg-sidebar p-0 text-text-primary">
    <SuperadminNavigationSidebar mobile onNavigate={onClose} />
  </dialog>;
}
