// Source-preserved local view; live service contract is not verified.
'use client';
import { useEffect, useState } from 'react';
import { Bell, Save } from 'lucide-react';
export function SuperadminProfileAccountNotificationsPanel({onDirtyChange}:{onDirtyChange?:(dirty:boolean)=>void}={}){
 const [dirty,setDirty]=useState(false);
 useEffect(()=>{onDirtyChange?.(dirty);return()=>onDirtyChange?.(false);},[dirty,onDirtyChange]);
 useEffect(()=>{
   if(!dirty)return;
   const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};
   window.addEventListener('beforeunload',warn);
   return()=>window.removeEventListener('beforeunload',warn);
 },[dirty]);
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
      <Bell className="w-6 h-6 text-purple" /> Notification Preferences
    </h2>
    
    <form className="space-y-6" onSubmit={event=>event.preventDefault()} onChange={event=>setDirty(Array.from(event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')).some(input=>input.checked!==input.defaultChecked))} onReset={()=>setDirty(false)}>
      <p role="status" className="text-sm text-text-secondary">These switches edit the unsaved preview only. No notifications are sent and preferences are not persisted.</p>
      {[
        { title: 'Security Alerts', desc: 'Get notified about new logins, password changes, and security events.', email: true, push: true, sms: true },
        { title: 'System Updates', desc: 'Receive announcements about new features and scheduled maintenance.', email: true, push: false, sms: false },
        { title: 'Owner Approvals', desc: 'Alerts when a new PG Owner registers and requires approval.', email: true, push: true, sms: false },
        { title: 'Support Tickets', desc: 'Notifications for new high-priority support tickets raised by owners.', email: true, push: true, sms: false },
        { title: 'Billing & Invoices', desc: 'Monthly subscription summaries and failed payment alerts.', email: true, push: false, sms: true },
      ].map((pref, i) => (
        <div key={pref.title} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-page rounded-2xl border border-border hover:border-border motion-safe:transition-colors">
          <div className="flex-1">
            <h3 className="font-bold text-text-primary text-base mb-1">{pref.title}</h3>
            <p className="text-sm text-text-secondary font-medium">{pref.desc}</p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" aria-label={`${pref.title}: Email`} defaultChecked={pref.email} className="w-4 h-4 rounded border-border text-text-primary focus:ring-primary bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
              <span className="text-sm font-bold text-text-secondary group-hover:text-text-primary motion-safe:transition-colors">Email</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" aria-label={`${pref.title}: Push`} defaultChecked={pref.push} className="w-4 h-4 rounded border-border text-text-primary focus:ring-primary bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
              <span className="text-sm font-bold text-text-secondary group-hover:text-text-primary motion-safe:transition-colors">Push</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" aria-label={`${pref.title}: SMS`} defaultChecked={pref.sms} className="w-4 h-4 rounded border-border text-text-primary focus:ring-primary bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
              <span className="text-sm font-bold text-text-secondary group-hover:text-text-primary motion-safe:transition-colors">SMS</span>
            </label>
          </div>
        </div>
      ))}
      
      <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-border mt-8">
        <button type="reset" disabled={!dirty} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus disabled:opacity-50">Reset draft</button>
        <button disabled title="Unavailable: verified service required" type="button" className="bg-primary-subtle text-text-primary border border-border hover:bg-overlay px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <Save className="w-5 h-5" /> Save Preferences
        </button>
      </div>
    </form>
  </div>
 );
}
