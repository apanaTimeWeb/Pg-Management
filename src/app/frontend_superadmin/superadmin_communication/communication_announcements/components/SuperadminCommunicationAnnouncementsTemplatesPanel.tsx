// Source-preserved local view; live service contract is not verified.
'use client';
import { LayoutTemplate, Edit, CheckCircle } from 'lucide-react';
export function SuperadminCommunicationAnnouncementsTemplatesPanel(){
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-purple-bg rounded-full blur-3xl"></div>
    
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center justify-between relative z-10">
      <div className="flex items-center gap-2"><LayoutTemplate className="w-6 h-6 text-purple" /> Notification Templates</div>
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
      {[
        { name: 'Welcome Email (New PG)', type: 'Email', status: 'Active', color: 'text-info', bg: 'bg-info-bg' },
        { name: 'Password Reset', type: 'Email / SMS', status: 'Active', color: 'text-text-primary', bg: 'bg-primary-subtle' },
        { name: 'PG Approval Success', type: 'WhatsApp', status: 'Active', color: 'text-success', bg: 'bg-success-bg' },
        { name: 'Subscription Expiry Alert', type: 'Email / WhatsApp', status: 'Active', color: 'text-warning', bg: 'bg-warning-bg' },
        { name: 'Invoice Generation', type: 'Email', status: 'Active', color: 'text-purple', bg: 'bg-purple-bg' },
        { name: 'Support Ticket Reply', type: 'In-App / Email', status: 'Active', color: 'text-info', bg: 'bg-info-bg' },
      ].map((tpl, i) => (
        <div key={i} className="p-5 bg-page border border-border rounded-2xl hover:border-purple motion-safe:transition-colors group">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-text-primary group-hover:text-purple motion-safe:transition-colors text-sm">{tpl.name}</h3>
            <button disabled title="Unavailable: verified service required" className="text-text-secondary group-hover:text-purple motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" aria-label="Unavailable: verified service required"><Edit className="w-4 h-4"  aria-hidden="true"/></button>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-2 py-1 rounded text-[10px] font-bold ${tpl.bg} ${tpl.color}`}>{tpl.type}</span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-success"><CheckCircle className="w-3 h-3" /> {tpl.status}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
 );
}
