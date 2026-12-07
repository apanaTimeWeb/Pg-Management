'use client';
import { AlertCircle } from 'lucide-react';
import type { SuperadminBillingRefundsRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/types/superadmin_billing_refunds.types';
export function SuperadminBillingRefundsList({ records, onSelect }: { records: readonly SuperadminBillingRefundsRecord[]; onSelect: (record: SuperadminBillingRefundsRecord) => void }) {
  return (
  <div className="flex flex-col h-full">
    <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page">
      <div className="flex items-center gap-3">
         <div className="p-2 rounded-xl bg-warning-bg text-warning"><AlertCircle className="w-6 h-6" /></div>
         <h2 className="text-xl font-black text-text-primary">Refund Requests</h2>
      </div>
    </div>

    <div role="region" aria-label="Refund Requests table scroll area" tabIndex={0} className="flex-1 min-w-0 overflow-auto p-4 focus-visible:ring-2 focus-visible:ring-border-focus">
      <table aria-label="Refund Requests" className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="bg-page border-b border-border">
            <th scope="col" className="sticky start-0 z-10 bg-page py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Refund ID</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Invoice / PG</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Reason</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Amount</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Status</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {records.length===0 && <tr><td colSpan={6} className="p-6 text-center text-text-secondary">No refund sample records available.</td></tr>}
          {records.map(ref => (
            <tr key={ref.id} className="hover:bg-page motion-safe:transition-colors">
              <td className="sticky start-0 z-10 bg-card py-4 px-4 font-bold text-text-primary">{ref.id}</td>
              <td className="py-4 px-4">
                <div className="font-bold text-text-primary">{ref.invoiceId}</div>
                <div className="text-xs text-text-secondary font-medium">{ref.pg}</div>
              </td>
              <td className="py-4 px-4 text-sm text-text-secondary font-medium truncate max-w-48" title={ref.reason}>{ref.reason}</td>
              <td className="py-4 px-4 text-right text-sm font-black text-danger">{ref.amount}</td>
              <td className="py-4 px-4 text-center">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                  ref.status === 'Approved' ? 'bg-success-bg text-success' : 'bg-warning-bg text-warning'
                }`}>
                  {ref.status}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <button type="button" aria-label={`Process ${ref.id} preview`} onClick={() => onSelect(ref)} className="bg-page border border-border px-3 py-1.5 rounded-lg text-sm font-bold text-text-primary hover:border-border-focus motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Process</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  );
}
