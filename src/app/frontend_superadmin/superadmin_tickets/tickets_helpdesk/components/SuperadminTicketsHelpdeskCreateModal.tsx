'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { superadminTicketsHelpdeskLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/schemas/superadmin_tickets_helpdesk_legacy_draft.schemas';
import type { CreateTicketFormData, SuperadminTicketsHelpdeskCreateModalProps } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/superadmin_tickets_helpdesk.types';
export function SuperadminTicketsHelpdeskCreateModal({isOpen,onClose,owners,formData,onSubmit}:SuperadminTicketsHelpdeskCreateModalProps) {
  const id=useId();
  const { register, reset, handleSubmit, setError, formState:{errors,isSubmitting,isDirty} }=useForm<CreateTicketFormData>({resolver:zodResolver(superadminTicketsHelpdeskLegacyDraftSchema),defaultValues:formData});
  useEffect(()=>{if(isOpen)reset(formData);},[isOpen,formData,reset]);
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
    if(!isDirty){onClose();return;}
    priorFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setConfirmDiscard(true);
  };
  if(!isOpen)return null;
  const submit=handleSubmit(draft=>{if(!owners.some(owner=>owner.id===draft.ownerId)){setError('ownerId',{type:'manual',message:'Select an existing preview owner.'});return;}onSubmit(draft);});
  return <dialog ref={ref} aria-modal="true" aria-labelledby={id+'-title'} onCancel={e=>{e.preventDefault();requestClose();}} className="fixed inset-0 m-auto w-[90vw] max-w-md max-h-[90vh] overflow-auto rounded-xl border border-border bg-card p-6 text-text-primary shadow-xl backdrop:bg-overlay backdrop:backdrop-blur-sm">
    <h2 id={id+'-title'} className="text-xl font-bold mb-4">Create Ticket on Behalf</h2>
    <p role="status" className="mb-4 text-sm text-text-secondary">Local demonstration only. No live support request is sent.</p>
    <form noValidate onSubmit={event=>{if(confirmDiscard){event.preventDefault();return;}void submit(event);}} className="space-y-4">
      <div className="space-y-1"><label htmlFor={id+'-owner'} className="block text-sm font-medium text-text-secondary">Select Owner *</label><select id={id+'-owner'} data-initial-focus required {...register('ownerId')} aria-invalid={Boolean(errors.ownerId)} aria-describedby={errors.ownerId?id+'-owner-error':undefined} className="w-full min-h-[44px] bg-input border border-border text-text-primary p-2.5 rounded-lg focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><option value="">-- Choose Owner --</option>{owners.map(owner=><option key={owner.id} value={owner.id}>{owner.businessName}</option>)}</select>{errors.ownerId&&<p id={id+'-owner-error'} role="alert" className="text-sm text-danger">Select an existing preview owner.</p>}</div>
      <div className="space-y-1"><label htmlFor={id+'-title-input'} className="block text-sm font-medium text-text-secondary">Title *</label><input id={id+'-title-input'} required {...register('title')} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title?id+'-title-error':undefined} className="w-full min-h-[44px] bg-input border border-border text-text-primary p-2.5 rounded-lg focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" placeholder="E.g. Cannot access dashboard"/>{errors.title&&<p id={id+'-title-error'} role="alert" className="text-sm text-danger">Enter a title.</p>}</div>
      <div className="space-y-1"><label htmlFor={id+'-description'} className="block text-sm font-medium text-text-secondary">Description *</label><textarea id={id+'-description'} required rows={3} {...register('description')} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description?id+'-description-error':undefined} className="w-full min-h-[44px] bg-input border border-border text-text-primary p-2.5 rounded-lg focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" placeholder="Describe the issue in detail..."/>{errors.description&&<p id={id+'-description-error'} role="alert" className="text-sm text-danger">Enter a description.</p>}</div>
      <div className="space-y-1"><label htmlFor={id+'-priority'} className="block text-sm font-medium text-text-secondary">Priority *</label><select id={id+'-priority'} required {...register('priority')} aria-invalid={Boolean(errors.priority)} aria-describedby={errors.priority?id+'-priority-error':undefined} className="w-full min-h-[44px] bg-input border border-border text-text-primary p-2.5 rounded-lg focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><option>Low</option><option>Medium</option><option>High</option></select>{errors.priority&&<p id={id+'-priority-error'} role="alert" className="text-sm text-danger">Select a valid priority.</p>}</div>
      {confirmDiscard && <div role="group" aria-labelledby={id+'-discard-title'} className="rounded-lg border border-border p-3">
        <p id={id+'-discard-title'} role="alert" className="font-semibold">Discard unsaved changes?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button ref={keepEditingRef} type="button" onClick={keepEditing} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus">Keep editing</button>
          <button type="button" onClick={()=>{setConfirmDiscard(false);onClose();}} className="min-h-[44px] rounded-lg border border-danger bg-danger-bg px-4 focus-visible:ring-2 focus-visible:ring-border-focus">Discard changes</button>
        </div>
      </div>}
      <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-border"><button type="button" onClick={requestClose} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Cancel</button><button type="submit" disabled={isSubmitting||confirmDiscard} className="min-h-[44px] rounded-lg border border-border bg-primary-subtle px-4 font-bold focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Create Ticket</button></div>
    </form>
  </dialog>;
}
