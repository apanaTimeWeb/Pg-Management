'use client';
import { useEffect, useId, useRef } from 'react';
import { X, Check } from 'lucide-react';

const fields = [
  {key:'name',label:'Plan Name',type:'text',placeholder:'e.g. Ultra Premium'},
  {key:'monthly',label:'Monthly Price (₹)',type:'number',placeholder:'4999'},
  {key:'yearly',label:'Yearly Price (₹)',type:'number',placeholder:'49990'},
  {key:'students',label:'Max Students Limit',type:'number',placeholder:'500'},
  {key:'trial',label:'Trial Days',type:'number',placeholder:'14'},
] as const;

// Source field preview only: no authoritative create-plan schema or service exists.
export function SuperadminPlansSubscriptionsCreatePreview({onClose}:{onClose:()=>void}) {
  const id=useId();
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=ref.current;
    if(!dialog)return;
    const previous=document.activeElement;
    if(typeof dialog.showModal==='function') {if(!dialog.open)dialog.showModal();}
    else dialog.setAttribute('open','');
    dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
    return ()=>{
      if(typeof dialog.close==='function'&&dialog.open)dialog.close();
      else dialog.removeAttribute('open');
      if(previous instanceof HTMLElement&&previous.isConnected)previous.focus();
    };
  },[]);
  return <dialog ref={ref} aria-modal="true" aria-labelledby={id+'-title'} aria-describedby={id+'-notice'} onCancel={event=>{event.preventDefault();onClose();}} className="fixed inset-0 m-auto w-[90vw] max-w-3xl max-h-[90vh] overflow-auto rounded-xl border border-border bg-card p-4 md:p-8 text-text-primary shadow-xl backdrop:bg-overlay backdrop:backdrop-blur-sm">
    <div className="flex justify-between items-center gap-3 mb-6">
      <h2 id={id+'-title'} className="text-xl font-bold">Create New Subscription Plan</h2>
      <button type="button" data-initial-focus aria-label="Close plan preview" onClick={onClose} className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-border hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><X className="w-5 h-5" aria-hidden="true"/></button>
    </div>
    <p id={id+'-notice'} role="status" className="mb-6 text-sm text-text-secondary">Unsaved field preview only. The create-plan service and authoritative field constraints are not verified; no plan can be saved here.</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      {fields.map(field=><div key={field.key} className="space-y-2">
        <label htmlFor={id+'-'+field.key} className="text-sm font-bold text-text-secondary">{field.label}</label>
        <input id={id+'-'+field.key} type={field.type} placeholder={field.placeholder} className="w-full min-h-[44px] px-4 py-3 bg-input border border-border rounded-lg text-text-primary focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"/>
      </div>)}
    </div>
    <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-border">
      <button type="button" onClick={onClose} className="min-h-[44px] rounded-lg border border-border px-5 font-bold hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Cancel</button>
      <button type="button" disabled className="min-h-[44px] rounded-lg border border-border bg-primary-subtle px-5 font-bold flex items-center gap-2 disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Check className="w-5 h-5" aria-hidden="true"/> Save Plan</button>
    </div>
  </dialog>;
}
