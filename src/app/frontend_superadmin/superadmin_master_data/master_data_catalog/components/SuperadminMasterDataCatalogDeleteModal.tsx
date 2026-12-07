'use client';
import { useId } from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { useSuperadminMasterDataCatalogDialog } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/hooks/useSuperadminMasterDataCatalogDialog';

interface SuperadminMasterDataCatalogDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  recordName: string;
}

export function SuperadminMasterDataCatalogDeleteModal({ isOpen, onClose, onConfirm, recordName }: SuperadminMasterDataCatalogDeleteModalProps) {
  const id = useId();
  const ref = useSuperadminMasterDataCatalogDialog(isOpen);
  if (!isOpen) return null;
  return (
    <dialog ref={ref} role="alertdialog" aria-modal="true" aria-labelledby={id+'-title'} aria-describedby={id+'-description'} onCancel={event => { event.preventDefault(); onClose(); }} className="fixed inset-0 m-auto w-[90vw] max-w-sm max-h-[90vh] overflow-auto rounded-xl border border-border bg-card p-6 text-center text-text-primary shadow-xl backdrop:bg-overlay backdrop:backdrop-blur-sm">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-danger-bg">
        <AlertTriangle className="h-8 w-8 text-danger" aria-hidden="true"/>
      </div>
      <h3 id={id+'-title'} className="mb-2 text-xl font-bold">Delete Record?</h3>
      <p id={id+'-description'} className="mb-8 text-text-secondary">Delete <strong className="text-text-primary">{recordName}</strong> from this local preview? This cannot be undone within the preview.</p>
      <div className="flex gap-3">
        <button type="button" data-initial-focus onClick={onClose} className="min-h-[44px] flex-1 rounded-lg border border-border px-3 font-medium hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Cancel</button>
        <button type="button" onClick={onConfirm} className="min-h-[44px] flex flex-1 items-center justify-center gap-2 rounded-lg border border-danger bg-danger-bg px-3 font-bold text-text-primary hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Trash2 className="h-4 w-4 text-danger" aria-hidden="true"/> Delete</button>
      </div>
    </dialog>
  );
}
