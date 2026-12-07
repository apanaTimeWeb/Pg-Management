'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { useSuperadminMasterDataCatalogDialog } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/hooks/useSuperadminMasterDataCatalogDialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { superadminMasterDataCatalogDraftSchema } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/schemas/superadmin_master_data_catalog_draft.schemas';
import type { SuperadminMasterDataCatalogFormModalProps } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/types/superadmin_master_data_catalog_form_modal.types';
import { X, Save, AlertCircle } from 'lucide-react';

import type {SuperadminMasterDataCatalogDraft} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/types/superadmin_master_data_catalog.types';

/**
 * Edits a single local catalog draft using its existing schema.
 * Dirty close is confirmed inside the active dialog; clean close and successful save keep their original behavior.
 * Browser unload is guarded only while an unsaved draft is open. Host category/route transitions remain outside this guard.
 */
export function SuperadminMasterDataCatalogFormModal({ isOpen, onClose, onSave, editData, activeMasterLabel }: SuperadminMasterDataCatalogFormModalProps) {
  const id = useId();
  const [confirmDiscard,setConfirmDiscard]=useState(false);
  const keepEditingRef=useRef<HTMLButtonElement>(null);
  const previousFocus=useRef<HTMLElement|null>(null);
  const dialogRef = useSuperadminMasterDataCatalogDialog(isOpen);
  const { register, handleSubmit, reset, setError, formState: { errors, isDirty, isSubmitting } } = useForm<SuperadminMasterDataCatalogDraft>({
    resolver: zodResolver(superadminMasterDataCatalogDraftSchema),
    defaultValues: { name: '', code: '', status: 'Active' },
  });
  useEffect(() => {
    setConfirmDiscard(false);
    if (isOpen) reset(editData ? { name: editData.name, code: editData.code, status: editData.status } : { name: '', code: '', status: 'Active' });
  }, [editData, isOpen, reset]);
  useEffect(()=>{
    if(!isOpen||!isDirty)return;
    const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};
    window.addEventListener('beforeunload',warn);
    return()=>window.removeEventListener('beforeunload',warn);
  },[isOpen,isDirty]);
  useEffect(()=>{if(confirmDiscard)keepEditingRef.current?.focus();},[confirmDiscard]);
  const keepEditing=()=>{
    setConfirmDiscard(false);
    if(previousFocus.current?.isConnected)previousFocus.current.focus();
  };
  const requestClose=()=>{
    if(isSubmitting)return;
    if(confirmDiscard){keepEditing();return;}
    if(!isDirty){onClose();return;}
    previousFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setConfirmDiscard(true);
  };
  const submit = handleSubmit(data => {
    if(confirmDiscard)return;
    const error = onSave(data);
    if (error) setError('code', { type: 'manual', message: error });
  });

  if (!isOpen) return null;

  return (
    <dialog ref={dialogRef} aria-labelledby={id+"-title"} aria-modal="true" onCancel={event => { event.preventDefault(); requestClose(); }} className="fixed inset-0 m-auto w-[90vw] max-w-md max-h-[90vh] overflow-auto rounded-xl border border-border bg-card text-text-primary shadow-xl backdrop:bg-overlay backdrop:backdrop-blur-sm">
      <form noValidate onSubmit={submit} className="flex flex-col">
        
        <div className="flex items-center justify-between p-6 border-b border-border bg-page">
          <h3 id={id+"-title"} className="text-xl font-black text-text-primary">
            {editData ? 'Edit' : 'Add New'} {activeMasterLabel}
          </h3>
          <button type="button" aria-label="Close record form" onClick={requestClose} className="p-2 text-text-secondary hover:text-danger hover:bg-danger-bg rounded-xl motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><X className="w-5 h-5"  aria-hidden="true"/></button>
        </div>

        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor={id+"-name"} className="text-sm font-bold text-text-secondary">Name <span className="text-danger">*</span></label>
            <input 
              type="text" 
              id={id+"-name"} data-initial-focus {...register("name")} aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? id+"-name-error" : undefined}
              className="w-full px-4 py-3 bg-page border border-border rounded-xl text-text-primary font-medium focus:outline-none focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
              placeholder={`Enter ${activeMasterLabel} name`} 
            />
            {errors.name && <p id={id+"-name-error"} role="alert" className="text-sm text-danger">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor={id+"-code"} className="text-sm font-bold text-text-secondary">Short Code <span className="text-danger">*</span></label>
            <input 
              type="text" 
              id={id+"-code"} {...register("code")} aria-required="true" aria-invalid={Boolean(errors.code)} aria-describedby={errors.code ? id+"-code-error" : id+"-code-hint"}
              className="w-full px-4 py-3 bg-page border border-border rounded-xl text-text-primary font-mono focus:outline-none focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
              placeholder="e.g. BPG, SAC" 
            />
            {errors.code && <p id={id+"-code-error"} role="alert" className="text-sm text-danger">{errors.code.message}</p>}
            <p id={id+"-code-hint"} className="text-xs text-text-secondary font-medium flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" /> Unique short identifier (2-4 chars)
            </p>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-bold text-text-secondary">Status</legend>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  {...register("status")} value="Active" 
                  className="accent-success focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                />
                <span className="text-sm font-bold text-text-primary">Active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  {...register("status")} value="Inactive" 
                  className="accent-danger focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                />
                <span className="text-sm font-bold text-primary">Inactive</span>
              </label>
            </div>
          </fieldset>
        </div>

        {confirmDiscard && <div role="group" aria-labelledby={id+"-discard-title"} className="mx-6 mb-4 rounded-lg border border-border p-3">
          <p id={id+"-discard-title"} role="alert" className="font-semibold">Discard unsaved record changes?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button ref={keepEditingRef} type="button" onClick={keepEditing} className="min-h-[44px] rounded-md border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus">Keep editing</button>
            <button type="button" onClick={()=>{setConfirmDiscard(false);onClose();}} className="min-h-[44px] rounded-md border border-danger bg-danger-bg px-4 focus-visible:ring-2 focus-visible:ring-border-focus">Discard changes</button>
          </div>
        </div>}
        <div className="p-6 border-t border-border bg-page flex flex-wrap justify-end gap-3">
          <button type="button" onClick={requestClose} className="px-5 py-2.5 rounded-xl font-bold text-text-secondary hover:bg-card border border-border motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            Cancel
          </button>
          <button 
            type="submit" disabled={confirmDiscard||isSubmitting}
            className="px-5 py-2.5 rounded-xl font-bold text-text-primary bg-primary-subtle border border-border hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
          >
            <Save className="w-4 h-4" />
            {editData ? 'Update Record' : 'Save Record'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
