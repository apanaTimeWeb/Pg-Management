'use client';
import { useEffect, useId } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { superadminMasterDataCatalogDraftSchema } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/schemas/superadmin_master_data_catalog_draft.schemas';
import type { SuperadminMasterDataCatalogFormModalProps } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/types/SuperadminMasterDataCatalogFormModal.types';
import { X, Save, AlertCircle } from 'lucide-react';

import type {SuperadminMasterDataCatalogDraft,SuperadminMasterDataCatalogRecord} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/types/SuperadminMasterDataCatalog.types';

export function SuperadminMasterDataCatalogFormModal({ isOpen, onClose, onSave, editData, activeMasterLabel }: SuperadminMasterDataCatalogFormModalProps) {
  const id = useId();
  const { register, handleSubmit, reset, setError, formState: { errors } } = useForm<SuperadminMasterDataCatalogDraft>({
    resolver: zodResolver(superadminMasterDataCatalogDraftSchema),
    defaultValues: { name: '', code: '', status: 'Active' },
  });
  useEffect(() => {
    if (isOpen) reset(editData ? { name: editData.name, code: editData.code, status: editData.status } : { name: '', code: '', status: 'Active' });
  }, [editData, isOpen, reset]);
  const submit = handleSubmit(data => {
    const error = onSave(data);
    if (error) setError('code', { type: 'manual', message: error });
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm motion-safe:animate-in motion-safe:fade-in duration-200">
      <form noValidate onSubmit={submit} className="bg-card w-full max-w-md rounded-3xl shadow-xl border border-border/50 overflow-auto max-h-[90vh] flex flex-col motion-safe:animate-in motion-safe:zoom-in-95 duration-200">
        
        <div className="flex items-center justify-between p-6 border-b border-border/50 bg-bg-page/50">
          <h3 id={id+"-title"} className="text-xl font-black text-text-primary">
            {editData ? 'Edit' : 'Add New'} {activeMasterLabel}
          </h3>
          <button type="button" aria-label="Close record form" onClick={onClose} className="p-2 text-secondary hover:text-danger hover:bg-danger-bg rounded-xl transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor={id+"-name"} className="text-sm font-bold text-secondary">Name <span className="text-danger">*</span></label>
            <input 
              type="text" 
              id={id+"-name"} {...register("name")} aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? id+"-name-error" : undefined}
              className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl text-primary font-medium focus:outline-none focus:ring-2 focus:ring-theme-primary/50" 
              placeholder={`Enter ${activeMasterLabel} name`} 
            />
            {errors.name && <p id={id+"-name-error"} role="alert" className="text-sm text-danger">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor={id+"-code"} className="text-sm font-bold text-secondary">Short Code <span className="text-danger">*</span></label>
            <input 
              type="text" 
              id={id+"-code"} {...register("code")} aria-required="true" aria-invalid={Boolean(errors.code)} aria-describedby={errors.code ? id+"-code-error" : id+"-code-hint"}
              className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl text-primary font-mono focus:outline-none focus:ring-2 focus:ring-theme-primary/50" 
              placeholder="e.g. BPG, SAC" 
            />
            {errors.code && <p id={id+"-code-error"} role="alert" className="text-sm text-danger">{errors.code.message}</p>}
            <p id={id+"-code-hint"} className="text-xs text-secondary font-medium flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" /> Unique short identifier (2-4 chars)
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-secondary">Status</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  {...register("status")} value="Active" 
                  className="accent-success"
                />
                <span className="text-sm font-bold text-primary">Active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  {...register("status")} value="Inactive" 
                  className="accent-danger"
                />
                <span className="text-sm font-bold text-primary">Inactive</span>
              </label>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-border/50 bg-bg-page/50 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl font-bold text-secondary hover:bg-card border border-border/50 transition-colors">
            Cancel
          </button>
          <button 
            type="submit"
            className="px-5 py-2.5 rounded-xl font-bold text-white bg-theme-primary hover:bg-theme-primary-hover transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {editData ? 'Update Record' : 'Save Record'}
          </button>
        </div>
      </form>
    </div>
  );
}
