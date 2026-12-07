'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Save } from 'lucide-react';
import { superadminPlansSubscriptionsLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/schemas/superadmin_plans_subscriptions_legacy_draft.schemas';
import type { SuperadminPlansSubscriptionsEditModalProps, SuperadminPlansSubscriptionsLegacyDraft } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/superadmin_plans_subscriptions.types';
const fields = [{key:'price',label:'Monthly Price (₹)',min:0},{key:'maxProperties',label:'Properties',min:1},{key:'maxBeds',label:'Beds',min:1},{key:'maxStaff',label:'Staff',min:1}] as const;
export function SuperadminPlansSubscriptionsEditModal({editPlan,setEditPlan,onSave}:SuperadminPlansSubscriptionsEditModalProps) {
  const id=useId();
  const isOpen=editPlan!==null;
  const { register, reset, handleSubmit, formState:{errors,isSubmitting,isDirty} }=useForm<SuperadminPlansSubscriptionsLegacyDraft>({resolver:zodResolver(superadminPlansSubscriptionsLegacyDraftSchema),defaultValues:{price:0,maxProperties:1,maxBeds:1,maxStaff:1}});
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

  const [confirmDiscard,setConfirmDiscard]=useState(false);
  const keepEditingRef=useRef<HTMLButtonElement>(null);
  const priorFocus=useRef<HTMLElement|null>(null);
  useEffect(()=>{if(!isOpen)setConfirmDiscard(false);},[isOpen]);
  useEffect(()=>{
    if(!isOpen||!isDirty)return;
    const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};
    window.addEventListener('beforeunload',warn);
    return()=>window.removeEventListener('beforeunload',warn);
  },[isOpen,isDirty]);
  useEffect(()=>{if(confirmDiscard)keepEditingRef.current?.focus();},[confirmDiscard]);
  const keepEditing=()=>{setConfirmDiscard(false);if(priorFocus.current?.isConnected)priorFocus.current.focus();};
  const requestClose=()=>{
    if(isSubmitting)return;
    if(confirmDiscard){keepEditing();return;}
    if(!isDirty){setEditPlan(null);return;}
    priorFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setConfirmDiscard(true);
  };
  if(!editPlan)return null;
  return <dialog ref={ref} aria-modal="true" aria-labelledby={id+'-title'} onCancel={e=>{e.preventDefault();requestClose();}} className="fixed inset-0 m-auto w-[90vw] max-w-md max-h-[90vh] overflow-auto rounded-xl border border-border bg-card p-6 text-text-primary shadow-xl backdrop:bg-overlay backdrop:backdrop-blur-sm">
    <div className="flex justify-between gap-3 items-center mb-4"><h2 id={id+'-title'} className="text-xl font-bold">Edit {editPlan.name} Plan</h2><button type="button" aria-label="Close plan editor" data-initial-focus onClick={requestClose} className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-border focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><X className="w-5 h-5" aria-hidden="true"/></button></div>
    <p role="status" className="mb-4 text-sm text-text-secondary">Local demonstration only. This form does not change live subscriptions.</p>
    <form noValidate onSubmit={event=>{if(confirmDiscard){event.preventDefault();return;}void handleSubmit(onSave)(event);}} className="space-y-4">
      {fields.map(field=><div key={field.key} className="space-y-1"><label htmlFor={id+'-'+field.key} className="block text-sm font-medium text-text-secondary">{field.label}</label><input id={id+'-'+field.key} type="number" min={field.min} step="1" required {...register(field.key,{valueAsNumber:true})} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key]?id+'-'+field.key+'-error':undefined} className="w-full min-h-[44px] bg-input border border-border text-text-primary p-2.5 rounded-lg focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"/>{errors[field.key]&&<p id={id+'-'+field.key+'-error'} role="alert" className="text-sm text-danger">Enter a whole number of at least {field.min}.</p>}</div>)}
      {confirmDiscard && <div role="group" aria-labelledby={id+'-discard-title'} className="rounded-lg border border-border p-3">
        <p id={id+'-discard-title'} role="alert" className="font-semibold">Discard unsaved changes?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button ref={keepEditingRef} type="button" onClick={keepEditing} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus">Keep editing</button>
          <button type="button" onClick={()=>{setConfirmDiscard(false);setEditPlan(null);}} className="min-h-[44px] rounded-lg border border-danger bg-danger-bg px-4 focus-visible:ring-2 focus-visible:ring-border-focus">Discard changes</button>
        </div>
      </div>}
      <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-border"><button type="button" onClick={requestClose} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Cancel</button><button type="submit" disabled={isSubmitting||confirmDiscard} className="min-h-[44px] flex items-center gap-2 rounded-lg border border-border bg-primary-subtle px-4 font-bold focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Save className="h-4 w-4" aria-hidden="true"/> Save Plan</button></div>
    </form>
  </dialog>;
}
