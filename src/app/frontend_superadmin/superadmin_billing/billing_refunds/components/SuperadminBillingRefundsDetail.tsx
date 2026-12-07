'use client';
import { CheckCircle, AlertCircle, RefreshCcw, Send, Eye, X, Check } from 'lucide-react';
import type { SuperadminBillingRefundsRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/types/superadmin_billing_refunds.types';
export function SuperadminBillingRefundsDetail({ selectedRefund, onBack }: { selectedRefund: SuperadminBillingRefundsRecord; onBack: () => void }) {
  return (
  <div className="flex flex-col h-full motion-safe:animate-in motion-safe:slide-in-from-right-8 motion-safe:duration-slow">
    <div className="p-6 border-b border-border flex items-center gap-4 bg-page">
      <button type="button" onClick={() => onBack()} className="px-3 py-1.5 border border-border bg-card rounded-xl text-sm font-bold text-text-secondary hover:text-text-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Back</button>
      <h2 className="text-xl font-black text-text-primary">Process Refund: {selectedRefund.id}</h2>
    </div>
    
    <div className="flex-1 overflow-auto p-8 bg-page">
       
       {/* Refund Lifecycle Flowchart */}
       <div className="mb-10 bg-card p-6 rounded-2xl border border-border">
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-6">Refund Processing Flow</h3>
          <div className="flex flex-wrap items-center justify-between gap-3 relative">
             <div className="absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2 z-0"></div>
             {[
               { step: 'Request', icon: AlertCircle, active: true, done: true },
               { step: 'Review', icon: Eye, active: selectedRefund.status === 'Review', done: selectedRefund.status === 'Approved' },
               { step: 'Approve/Reject', icon: CheckCircle, active: false, done: selectedRefund.status === 'Approved' },
               { step: 'Gateway Refund', icon: RefreshCcw, active: false, done: false },
               { step: 'Notification', icon: Send, active: false, done: false }
             ].map((s, i) => (
               <div key={i} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-card ${
                    s.done ? 'bg-success-bg text-success' : s.active ? 'bg-warning-bg text-warning ring-2 ring-warning' : 'bg-page text-text-secondary border-border'
                  }`}>
                     <s.icon className="w-4 h-4" />
                  </div>
                  <span className={`text-xs font-bold ${s.active || s.done ? 'text-text-primary' : 'text-text-secondary'}`}>{s.step}</span>
               </div>
             ))}
          </div>
       </div>

       {/* Details & Actions */}
       <div className="flex flex-col gap-6">
          <div className="space-y-4">
             <div className="bg-card p-5 rounded-2xl border border-border">
               <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Request Details</h3>
               <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-text-secondary font-medium">Invoice No:</span> <span className="font-bold text-text-primary">{selectedRefund.invoiceId}</span></div>
                  <div className="flex justify-between"><span className="text-text-secondary font-medium">PG Owner:</span> <span className="font-bold text-text-primary">{selectedRefund.pg}</span></div>
                  <div className="flex justify-between"><span className="text-text-secondary font-medium">Requested Date:</span> <span className="font-bold text-text-primary">{selectedRefund.requestDate}</span></div>
                  <div className="flex justify-between"><span className="text-text-secondary font-medium">Amount:</span> <span className="font-black text-danger">{selectedRefund.amount}</span></div>
                  <div className="pt-3 border-t border-border">
                     <span className="text-text-secondary font-medium block mb-1">Reason provided:</span>
                     <p className="font-medium text-text-primary italic">"{selectedRefund.reason}"</p>
                  </div>
               </div>
             </div>
          </div>

          <div className="space-y-4">
             <div className="bg-card p-5 rounded-2xl border border-border flex flex-col h-full">
               <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Action Panel</h3>
               <div className="flex-1 space-y-4">
                 <p className="text-sm text-text-secondary">Local preview only. Notes and notification selection are not saved or sent.</p>
                 <textarea aria-label="Local refund review notes" rows={3} placeholder="Add internal review notes..." className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-border-focus font-medium text-text-primary resize-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"></textarea>
                 <label className="flex items-center gap-2 text-sm font-bold text-text-primary cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-border text-text-primary focus:ring-border-focus bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                    Notify user regarding this update
                 </label>
               </div>
               <div className="flex flex-wrap gap-3 pt-4 mt-auto border-t border-border">
                  <button type="button" disabled title="Unavailable: backend contract not verified" className="flex-1 bg-success-bg text-success py-3 rounded-xl font-bold flex items-center justify-center gap-2 motion-safe:transition-colors shadow-md focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                     <Check className="w-5 h-5" /> Approve Refund
                  </button>
                  <button type="button" disabled title="Unavailable: backend contract not verified" className="flex-1 bg-danger-bg text-danger py-3 rounded-xl font-bold flex items-center justify-center gap-2 motion-safe:transition-colors shadow-md focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                     <X className="w-5 h-5" /> Reject Request
                  </button>
               </div>
             </div>
          </div>
       </div>

    </div>
  </div>
  );
}
