'use client';
import { Download, Send } from 'lucide-react';
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/SuperadminBillingInvoices.types';
export function SuperadminBillingInvoicesDetail({ selectedInvoice, onBack }: { selectedInvoice: SuperadminBillingInvoicesRecord; onBack: () => void }) {
  return (
  <div className="flex flex-col h-full motion-safe:animate-in motion-safe:slide-in-from-right-8 motion-safe:duration-slow">
    <div className="p-6 border-b border-border/50 flex items-center justify-between bg-bg-page/50">
      <div className="flex items-center gap-4">
        <button onClick={() => onBack()} className="px-3 py-1.5 border border-border/50 bg-card rounded-xl text-sm font-bold text-secondary hover:text-primary motion-safe:transition-colors">Back</button>
        <div>
          <h2 className="text-xl font-black text-primary">Invoice: {selectedInvoice.id}</h2>
          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold mt-1 ${
                  selectedInvoice.status === 'Paid' ? 'bg-success-bg text-success' : 
                  selectedInvoice.status === 'Pending' ? 'bg-warning-bg text-warning-fg' : 
                  'bg-danger-bg text-danger'
                }`}>
            {selectedInvoice.status}
          </span>
        </div>
      </div>
      <div className="flex gap-2">
         <button disabled title="Unavailable: backend contract not verified" className="bg-info hover:bg-info/90 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors text-sm"><Download className="w-4 h-4"/> Download PDF</button>
         <button disabled title="Unavailable: backend contract not verified" className="bg-theme-primary hover:bg-theme-primary-hover text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors text-sm"><Send className="w-4 h-4"/> Resend Email</button>
      </div>
    </div>
    <div className="flex-1 overflow-auto p-8 bg-bg-page/30 flex justify-center">
       {/* Invoice Document Layout */}
       <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg border border-border p-10 flex flex-col text-gray-800">
          <div className="flex justify-between items-start border-b pb-6">
             <div>
                <h1 className="text-3xl font-black text-theme-primary mb-1">SmartPG</h1>
                <p className="text-sm font-medium text-gray-500">Global Tech Park, Sector 44, Gurgaon</p>
                <p className="text-sm font-medium text-gray-500">GSTIN: 06ABCDE1234F1Z5</p>
             </div>
             <div className="text-right">
                <h2 className="text-2xl font-black text-gray-800 mb-1">INVOICE</h2>
                <p className="text-sm font-bold text-gray-600">No: {selectedInvoice.id}</p>
                <p className="text-sm font-bold text-gray-600">Date: {selectedInvoice.date}</p>
             </div>
          </div>
          <div className="py-6 border-b flex justify-between">
             <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Billed To</h3>
                <p className="font-bold text-lg">{selectedInvoice.pg}</p>
                <p className="text-sm font-medium text-gray-600">{selectedInvoice.plan}</p>
             </div>
          </div>
          <div className="py-6 flex-1">
             <table className="w-full text-left">
                <thead>
                   <tr className="border-b-2 border-gray-200">
                      <th className="py-2 text-sm font-bold text-gray-600">Description</th>
                      <th className="py-2 text-sm font-bold text-gray-600 text-right">Amount</th>
                   </tr>
                </thead>
                <tbody>
                   <tr className="border-b border-gray-100">
                      <td className="py-4 text-sm font-medium">Subscription: {selectedInvoice.plan}</td>
                      <td className="py-4 text-sm font-medium text-right">{selectedInvoice.amount}</td>
                   </tr>
                   <tr className="border-b border-gray-100">
                      <td className="py-4 text-sm font-medium">Discount Applied</td>
                      <td className="py-4 text-sm font-medium text-right text-success">-{selectedInvoice.discount}</td>
                   </tr>
                   <tr className="border-b border-gray-100">
                      <td className="py-4 text-sm font-medium">Tax / GST (18%)</td>
                      <td className="py-4 text-sm font-medium text-right">{selectedInvoice.tax}</td>
                   </tr>
                </tbody>
             </table>
          </div>
          <div className="pt-6 border-t flex justify-end">
             <div className="w-1/2">
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                   <span className="font-bold text-gray-600">Total Amount</span>
                   <span className="text-2xl font-black text-theme-primary">{selectedInvoice.total}</span>
                </div>
             </div>
          </div>
       </div>
    </div>
  </div>
  );
}
