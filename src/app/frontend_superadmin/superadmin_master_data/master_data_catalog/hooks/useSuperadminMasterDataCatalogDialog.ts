'use client';
import { useEffect, useRef } from 'react';

// Native modal top layer supplies background inertness and focus containment in browsers.
// The open-attribute fallback is for non-browser DOM harnesses without showModal.
export function useSuperadminMasterDataCatalogDialog(isOpen: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!isOpen || !dialog) return;
    const previous = document.activeElement;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    const initial = dialog.querySelector<HTMLElement>('[data-initial-focus]');
    initial?.focus();
    return () => {
      if (typeof dialog.close === 'function' && dialog.open) dialog.close();
      else dialog.removeAttribute('open');
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [isOpen]);
  return ref;
}
