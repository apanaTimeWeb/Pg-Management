'use client';
import { Download, Send } from 'lucide-react';
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/superadmin_billing_invoices.types';
export function SuperadminBillingInvoicesDetail({ selectedInvoice, onBack }: { selectedInvoice: SuperadminBillingInvoicesRecord; onBack: () => void }) {
  return (
  <div className="flex flex-col h-full motion-safe:animate-in motion-safe:slide-in-from-right-8 motion-safe:duration-slow">
    <div className="p-6 border-b border-border flex flex-wrap items-center justify-between gap-4 bg-page">
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => onBack()} className="px-3 py-1.5 border border-border bg-card rounded-xl text-sm font-bold text-text-secondary hover:text-text-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Back</button>
        <div>
          <h2 className="text-xl font-black text-text-primary">Invoice: {selectedInvoice.id}</h2>
          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold mt-1 ${
                  selectedInvoice.status === 'Paid' ? 'bg-success-bg text-success' : 
                  selectedInvoice.status === 'Pending' ? 'bg-warning-bg text-warning' : 
                  'bg-danger-bg text-danger'
                }`}>
            {selectedInvoice.status}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
         <button type="button" disabled title="Unavailable: backend contract not verified" className="bg-info-bg text-info px-4 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Download className="w-4 h-4"/> Download PDF</button>
         <button type="button" disabled title="Unavailable: backend contract not verified" className="bg-primary-subtle text-text-primary px-4 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Send className="w-4 h-4"/> Resend Email</button>
      </div>
    </div>
    <div className="flex-1 overflow-auto p-8 bg-page flex justify-center">
       {/* Invoice Document Layout */}
       <div className="bg-card w-full min-w-0 max-w-3xl rounded-xl shadow-lg border border-border p-4 sm:p-10 flex flex-col text-text-primary">
          <div className="flex flex-wrap justify-between items-start gap-4 border-b border-border pb-6">
             <div>
                <h1 className="text-3xl font-black text-text-primary mb-1">SmartPG</h1>
                <p className="text-sm font-medium text-text-secondary">Global Tech Park, Sector 44, Gurgaon</p>
                <p className="text-sm font-medium text-text-secondary">GSTIN: 06ABCDE1234F1Z5</p>
             </div>
             <div className="text-right">
                <h2 className="text-2xl font-black text-text-primary mb-1">INVOICE</h2>
                <p className="text-sm font-bold text-text-secondary">No: {selectedInvoice.id}</p>
                <p className="text-sm font-bold text-text-secondary">Date: {selectedInvoice.date}</p>
             </div>
          </div>
          <div className="py-6 border-b flex justify-between">
             <div>
                <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-2">Billed To</h3>
                <p className="font-bold text-lg">{selectedInvoice.pg}</p>
                <p className="text-sm font-medium text-text-secondary">{selectedInvoice.plan}</p>
             </div>
          </div>
          <div className="py-6 flex-1">
             <table className="w-full text-left">
                <thead>
                   <tr className="border-b-2 border-border">
                      <th scope="col" className="py-2 text-sm font-bold text-text-secondary">Description</th>
                      <th scope="col" className="py-2 text-sm font-bold text-text-secondary text-right">Amount</th>
                   </tr>
                </thead>
                <tbody>
                   <tr className="border-b border-border">
                      <td className="py-4 text-sm font-medium">Subscription: {selectedInvoice.plan}</td>
                      <td className="py-4 text-sm font-medium text-right">{selectedInvoice.amount}</td>
                   </tr>
                   <tr className="border-b border-border">
                      <td className="py-4 text-sm font-medium">Discount Applied</td>
                      <td className="py-4 text-sm font-medium text-right text-success">-{selectedInvoice.discount}</td>
                   </tr>
                   <tr className="border-b border-border">
                      <td className="py-4 text-sm font-medium">Tax / GST (18%)</td>
                      <td className="py-4 text-sm font-medium text-right">{selectedInvoice.tax}</td>
                   </tr>
                </tbody>
             </table>
          </div>
          <div className="pt-6 border-t flex justify-end">
             <div className="w-full sm:w-1/2">
                <div className="flex justify-between items-center bg-page p-4 rounded-lg">
                   <span className="font-bold text-text-secondary">Total Amount</span>
                   <span className="text-2xl font-black text-text-primary">{selectedInvoice.total}</span>
                </div>
             </div>
          </div>
       </div>
    </div>
  </div>
  );
}
