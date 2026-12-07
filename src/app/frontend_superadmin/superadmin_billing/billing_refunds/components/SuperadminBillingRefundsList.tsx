'use client';
import { AlertCircle } from 'lucide-react';
import type { SuperadminBillingRefundsRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/types/SuperadminBillingRefunds.types';
export function SuperadminBillingRefundsList({ records, onSelect }: { records: readonly SuperadminBillingRefundsRecord[]; onSelect: (record: SuperadminBillingRefundsRecord) => void }) {
  return (
  <div className="flex flex-col h-full">
    <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-bg-page/50">
      <div className="flex items-center gap-3">
         <div className="p-2 rounded-xl bg-warning-bg text-warning"><AlertCircle className="w-6 h-6" /></div>
         <h2 className="text-xl font-black text-primary">Refund Requests</h2>
      </div>
    </div>

    <div className="flex-1 overflow-auto p-4">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="bg-bg-page/50 border-b border-border/50">
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Refund ID</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Invoice / PG</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Reason</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-right">Amount</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-center">Status</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/30">
          {records.length===0 && <tr><td colSpan={6} className="p-6 text-center text-text-secondary">No refund sample records available.</td></tr>}
          {records.map((ref, i) => (
            <tr key={i} className="hover:bg-bg-page/50 motion-safe:transition-colors">
              <td className="py-4 px-4 font-bold text-primary">{ref.id}</td>
              <td className="py-4 px-4">
                <div className="font-bold text-primary">{ref.invoiceId}</div>
                <div className="text-xs text-secondary font-medium">{ref.pg}</div>
              </td>
              <td className="py-4 px-4 text-sm text-secondary font-medium truncate max-w-[200px]">{ref.reason}</td>
              <td className="py-4 px-4 text-right text-sm font-black text-danger">{ref.amount}</td>
              <td className="py-4 px-4 text-center">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                  ref.status === 'Approved' ? 'bg-success-bg text-success' : 'bg-warning-bg text-warning-fg'
                }`}>
                  {ref.status}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <button onClick={() => onSelect(ref)} className="bg-bg-page border border-border/50 px-3 py-1.5 rounded-lg text-sm font-bold text-primary hover:border-theme-primary motion-safe:transition-colors">Process</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  );
}
