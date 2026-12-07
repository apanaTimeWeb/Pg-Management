'use client';

import { useEffect, useId, useRef } from 'react';

interface ResetPreviewDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

/** Local demonstration only; never collects credentials or performs a reset. */
export function SuperadminOwnersDetailResetPreviewDialog({ open, onClose, onConfirm }: ResetPreviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const previous = document.activeElement;
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    cancelRef.current?.focus();
    return () => {
      if (dialog.open) {
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
      }
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [open]);

  return (
    <dialog ref={dialogRef} aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId}
      onCancel={event => { event.preventDefault(); onClose(); }}
      className="m-auto w-[90vw] max-w-sm max-h-[90dvh] overflow-auto rounded-xl border border-border bg-card p-4 text-text-primary shadow-2xl backdrop:bg-overlay backdrop:backdrop-blur-sm sm:p-6">
      <h3 id={titleId} className="mb-2 text-lg font-bold">Reset Password</h3>
      <p id={descriptionId} className="mb-4 text-sm text-text-secondary">Password reset is unavailable until the server-authorized service is connected. No password will be changed.</p>
      <form onSubmit={event => { event.preventDefault(); onConfirm(); }}>
        <p className="text-sm text-text-secondary">No password entry is required in demonstration mode.</p>
        <div className="mt-4 flex flex-wrap justify-end gap-3">
          <button ref={cancelRef} type="button" onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Cancel</button>
          <button type="submit"
            className="min-h-[44px] min-w-[44px] rounded-md border border-border bg-primary-subtle px-4 py-2 text-sm font-medium hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Confirm Reset</button>
        </div>
      </form>
    </dialog>
  );
}
