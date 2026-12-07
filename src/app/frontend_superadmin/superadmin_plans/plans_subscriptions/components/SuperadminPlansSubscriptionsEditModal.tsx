'use client';
import { useEffect, useId, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Save } from 'lucide-react';
import { superadminPlansSubscriptionsLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/schemas/superadmin_plans_subscriptions_legacy_draft.schemas';
import type { SuperadminPlansSubscriptionsEditModalProps, SuperadminPlansSubscriptionsLegacyDraft } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/superadmin_plans_subscriptions.types';
const fields = [{key:'price',label:'Monthly Price (₹)',min:0},{key:'maxProperties',label:'Properties',min:1},{key:'maxBeds',label:'Beds',min:1},{key:'maxStaff',label:'Staff',min:1}] as const;
export function SuperadminPlansSubscriptionsEditModal({editPlan,setEditPlan,onSave}:SuperadminPlansSubscriptionsEditModalProps) {
  const id=useId();
  const isOpen=editPlan!==null;
  const { register, reset, handleSubmit, formState:{errors,isSubmitting} }=useForm<SuperadminPlansSubscriptionsLegacyDraft>({resolver:zodResolver(superadminPlansSubscriptionsLegacyDraftSchema),defaultValues:{price:0,maxProperties:1,maxBeds:1,maxStaff:1}});
  useEffect(()=>{if(editPlan)reset({price:editPlan.price,maxProperties:editPlan.maxProperties,maxBeds:editPlan.maxBeds,maxStaff:editPlan.maxStaff});},[editPlan,reset]);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!isOpen || !dialog) return;
    const previous = document.activeElement;
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else dialog.setAttribute('open', '');
    dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
    return () => {
      if (typeof dialog.close === 'function' && dialog.open) dialog.close();
      else dialog.removeAttribute('open');
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [isOpen]);

  if(!editPlan)return null;
  const close=()=>setEditPlan(null);
  return <dialog ref={ref} aria-modal="true" aria-labelledby={id+'-title'} onCancel={e=>{e.preventDefault();close();}} className="fixed inset-0 m-auto w-[90vw] max-w-md max-h-[90vh] overflow-auto rounded-xl border border-border bg-card p-6 text-text-primary shadow-xl backdrop:bg-overlay backdrop:backdrop-blur-sm">
    <div className="flex justify-between gap-3 items-center mb-4"><h2 id={id+'-title'} className="text-xl font-bold">Edit {editPlan.name} Plan</h2><button type="button" aria-label="Close plan editor" data-initial-focus onClick={close} className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-border focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><X className="w-5 h-5" aria-hidden="true"/></button></div>
    <p role="status" className="mb-4 text-sm text-text-secondary">Local demonstration only. This form does not change live subscriptions.</p>
    <form noValidate onSubmit={handleSubmit(onSave)} className="space-y-4">
      {fields.map(field=><div key={field.key} className="space-y-1"><label htmlFor={id+'-'+field.key} className="block text-sm font-medium text-text-secondary">{field.label}</label><input id={id+'-'+field.key} type="number" min={field.min} step="1" required {...register(field.key,{valueAsNumber:true})} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key]?id+'-'+field.key+'-error':undefined} className="w-full min-h-[44px] bg-input border border-border text-text-primary p-2.5 rounded-lg focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"/>{errors[field.key]&&<p id={id+'-'+field.key+'-error'} role="alert" className="text-sm text-danger">Enter a whole number of at least {field.min}.</p>}</div>)}
      <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-border"><button type="button" onClick={close} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Cancel</button><button type="submit" disabled={isSubmitting} className="min-h-[44px] flex items-center gap-2 rounded-lg border border-border bg-primary-subtle px-4 font-bold focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Save className="h-4 w-4" aria-hidden="true"/> Save Plan</button></div>
    </form>
  </dialog>;
}
