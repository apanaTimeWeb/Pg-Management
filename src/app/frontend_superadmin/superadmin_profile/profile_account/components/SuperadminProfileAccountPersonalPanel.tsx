// Source-preserved local view; live service contract is not verified.
'use client';
import {useEffect,useId,useState} from 'react';
import type {SuperadminProfileIdentity} from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
import { User, Mail, Phone, Save } from 'lucide-react';
export function SuperadminProfileAccountPersonalPanel({session,onDirtyChange}:{session:SuperadminProfileIdentity;onDirtyChange?:(dirty:boolean)=>void}){
 const id=useId();
 const [name,setName]=useState(session?.name||'');
 const [email,setEmail]=useState(session?.email||'');
 const [phone,setPhone]=useState('');
 const isDirty=name!==(session?.name||'')||email!==(session?.email||'')||phone!=='';
 useEffect(()=>{onDirtyChange?.(isDirty);return()=>onDirtyChange?.(false);},[isDirty,onDirtyChange]);
  useEffect(()=>{
    if(!isDirty)return;
    const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};
    window.addEventListener('beforeunload',warn);
    return()=>window.removeEventListener('beforeunload',warn);
  },[isDirty]);

 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
      <User className="w-6 h-6 text-info" /> Personal Information
    </h2>
    <p role="status" className="mb-4 text-sm text-text-secondary">Unsaved local preview. Profile updates require a verified service.</p>
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col gap-6">
        <div className="space-y-2">
          <label htmlFor={id+'-name'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">Full Name</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="w-5 h-5 text-text-secondary" />
            </div>
            <input id={id+'-name'} type="text" value={name} onChange={event=>setName(event.target.value)} className="w-full pl-10 pr-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-border-focus motion-safe:transition-all font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor={id+'-email'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="w-5 h-5 text-text-secondary" />
            </div>
            <input id={id+'-email'} type="email" value={email} onChange={event=>setEmail(event.target.value)} className="w-full pl-10 pr-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-border-focus motion-safe:transition-all font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor={id+'-phone'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">Mobile Number</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone className="w-5 h-5 text-text-secondary" />
            </div>
            <input id={id+'-phone'} type="tel" value={phone} onChange={event=>setPhone(event.target.value)} placeholder="Demo phone number" className="w-full pl-10 pr-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-border-focus motion-safe:transition-all font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-border">
        <button type="button" disabled={!isDirty} onClick={()=>{setName(session?.name||'');setEmail(session?.email||'');setPhone('');}} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus disabled:opacity-50">Reset draft</button>
        <button disabled title="Unavailable: verified service required" type="button" className="bg-primary-subtle text-text-primary border border-border hover:bg-overlay px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <Save className="w-5 h-5" /> Save Changes
        </button>
      </div>
    </form>
  </div>
 );
}
