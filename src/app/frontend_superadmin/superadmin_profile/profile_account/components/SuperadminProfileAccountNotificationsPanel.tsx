// Source-preserved local view; live service contract is not verified.
'use client';
import { Bell, Save } from 'lucide-react';
export function SuperadminProfileAccountNotificationsPanel(){
 return (
  <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2">
      <Bell className="w-6 h-6 text-purple" /> Notification Preferences
    </h2>
    
    <div className="space-y-6">
      {[
        { title: 'Security Alerts', desc: 'Get notified about new logins, password changes, and security events.', email: true, push: true, sms: true },
        { title: 'System Updates', desc: 'Receive announcements about new features and scheduled maintenance.', email: true, push: false, sms: false },
        { title: 'Owner Approvals', desc: 'Alerts when a new PG Owner registers and requires approval.', email: true, push: true, sms: false },
        { title: 'Support Tickets', desc: 'Notifications for new high-priority support tickets raised by owners.', email: true, push: true, sms: false },
        { title: 'Billing & Invoices', desc: 'Monthly subscription summaries and failed payment alerts.', email: true, push: false, sms: true },
      ].map((pref, i) => (
        <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-bg-page rounded-2xl border border-border/50 hover:border-border transition-colors">
          <div className="flex-1">
            <h3 className="font-bold text-primary text-base mb-1">{pref.title}</h3>
            <p className="text-sm text-secondary font-medium">{pref.desc}</p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" defaultChecked={pref.email} className="w-4 h-4 rounded border-border text-theme-primary focus:ring-theme-primary bg-bg-card" />
              <span className="text-sm font-bold text-secondary group-hover:text-primary transition-colors">Email</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" defaultChecked={pref.push} className="w-4 h-4 rounded border-border text-theme-primary focus:ring-theme-primary bg-bg-card" />
              <span className="text-sm font-bold text-secondary group-hover:text-primary transition-colors">Push</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" defaultChecked={pref.sms} className="w-4 h-4 rounded border-border text-theme-primary focus:ring-theme-primary bg-bg-card" />
              <span className="text-sm font-bold text-secondary group-hover:text-primary transition-colors">SMS</span>
            </label>
          </div>
        </div>
      ))}
      
      <div className="flex justify-end pt-4 border-t border-border/50 mt-8">
        <button disabled title="Unavailable: verified service required" type="button" className="bg-theme-primary hover:bg-theme-primary-hover text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg">
          <Save className="w-5 h-5" /> Save Preferences
        </button>
      </div>
    </div>
  </div>
 );
}
