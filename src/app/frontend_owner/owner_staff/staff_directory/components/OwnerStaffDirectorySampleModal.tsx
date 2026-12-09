'use client';

import { useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';

type OwnerStaffDirectorySampleModalProps = {
  view: 'all' | 'managers' | 'cooks';
  onClose: () => void;
  onSave: () => void;
};

export function OwnerStaffDirectorySampleModal({ view, onClose, onSave }: OwnerStaffDirectorySampleModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // The browser manages modal focus containment. Restore the triggering element on unmount.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previous = document.activeElement;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, []);
  return (
    <dialog ref={dialogRef} aria-labelledby="staff-sample-title" aria-describedby="staff-sample-description"
      onCancel={event => { event.preventDefault(); onClose(); }}
      className="m-auto w-full max-w-sm max-h-[90dvh] overflow-auto rounded-xl border border-border bg-card text-text-primary shadow-xl backdrop:bg-overlay">
      <div className="p-5 border-b border-border flex items-center justify-between gap-2 bg-primary-subtle">
        <h2 id="staff-sample-title" className="text-xl font-bold flex items-center gap-2">
          <Plus className="w-5 h-5 shrink-0" aria-hidden="true" /> New {view === 'all' ? 'Employee' : view === 'managers' ? 'Manager' : 'Cook'}
        </h2>
        <button type="button" autoFocus aria-label="Close sample staff dialog" onClick={onClose} className="p-2 hover:bg-overlay rounded-lg">X</button>
      </div>
      <div className="p-6 space-y-4 bg-page">
        <p id="staff-sample-description" className="text-sm text-secondary">Sample only: Save inserts a predefined sample row. Entered values do not create or update accounts.</p>
        <div>
          <label htmlFor="staff-sample-name" className="block text-xs font-bold text-secondary uppercase mb-2">Name</label>
          <input id="staff-sample-name" type="text" placeholder={view === 'cooks' ? 'e.g. Chhotu' : 'e.g. Shyam Lal'} className="w-full px-4 py-2 bg-card border border-border rounded-xl focus:border-border-focus text-sm font-bold text-text-primary" />
        </div>
        {view === 'all' && (
          <div>
            <label htmlFor="staff-sample-role" className="block text-xs font-bold text-secondary uppercase mb-2">Role</label>
            <input id="staff-sample-role" type="text" placeholder="e.g. Property Manager" className="w-full px-4 py-2 bg-card border border-border rounded-xl focus:border-border-focus text-sm font-bold text-text-primary" />
          </div>
        )}
      </div>
      <div className="p-5 border-t border-border bg-card flex flex-wrap justify-end gap-3">
        <button type="button" onClick={onClose} className="px-5 py-2 bg-overlay text-text-primary rounded-xl font-bold hover:bg-page">Cancel</button>
        <button type="button" onClick={onSave} className="px-5 py-2 bg-primary-subtle border border-primary text-text-primary rounded-xl font-bold">Save</button>
      </div>
    </dialog>
  );
}
