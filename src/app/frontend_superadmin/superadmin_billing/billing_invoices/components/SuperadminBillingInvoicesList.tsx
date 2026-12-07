'use client';
import { useState } from 'react';
import { Receipt, XCircle, RefreshCcw, Search, Filter, Download, Send, Eye } from 'lucide-react';
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/superadmin_billing_invoices.types';
export function SuperadminBillingInvoicesList({ records, onSelect }: { records: readonly SuperadminBillingInvoicesRecord[]; onSelect: (record: SuperadminBillingInvoicesRecord) => void }) {
  const [search, setSearch] = useState('');
  const visibleRecords = records.filter(record => record.id.toLowerCase().includes(search.trim().toLowerCase()));
  return (
  <div className="flex flex-col h-full">
    <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page">
      <div className="flex items-center gap-3">
         <div className="p-2 rounded-xl bg-primary-subtle text-text-primary"><Receipt className="w-6 h-6" /></div>
         <h2 className="text-xl font-black text-text-primary">Invoices</h2>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" aria-label="Search sample invoice number" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search Invoice No..." className="pl-9 pr-4 py-2 w-full sm:w-64 bg-card border border-border rounded-xl text-sm focus:ring-2 focus:ring-border-focus font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
        </div>
        <button type="button" disabled aria-label="Invoice filters unavailable" title="Unavailable: backend contract not verified" className="p-2 border border-border bg-card rounded-xl text-text-secondary hover:text-text-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Filter className="w-4 h-4"  aria-hidden="true"/></button>
      </div>
    </div>

    <div role="region" aria-label="Invoices table scroll area" tabIndex={0} className="flex-1 min-w-0 overflow-auto p-4 focus-visible:ring-2 focus-visible:ring-border-focus">
      <table aria-label="Invoices" className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="bg-page border-b border-border">
            <th scope="col" className="sticky start-0 z-10 bg-page py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Invoice Info</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">PG / Owner</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Total Amount</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Status</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {records.length===0 && <tr><td colSpan={5} className="p-6 text-center text-text-secondary">No invoice sample records available.</td></tr>}
          {records.length > 0 && visibleRecords.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-text-secondary">No matching sample invoices.</td></tr>}
          {visibleRecords.map(inv => (
            <tr key={inv.id} className="hover:bg-page motion-safe:transition-colors">
              <td className="sticky start-0 z-10 bg-card py-4 px-4">
                <div className="font-bold text-text-primary">{inv.id}</div>
                <div className="text-xs text-text-secondary font-medium">{inv.date} • {inv.plan}</div>
              </td>
              <td className="py-4 px-4 text-sm font-bold text-text-primary">{inv.pg}</td>
              <td className="py-4 px-4 text-right text-sm font-black text-text-primary">{inv.total}</td>
              <td className="py-4 px-4 text-center">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                  inv.status === 'Paid' ? 'bg-success-bg text-success' : 
                  inv.status === 'Pending' ? 'bg-warning-bg text-warning' : 
                  'bg-danger-bg text-danger'
                }`}>
                  {inv.status}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button type="button" aria-label={`View Details for ${inv.id}`} onClick={() => onSelect(inv)} className="p-1.5 text-text-primary hover:bg-primary-subtle rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="View Details"><Eye className="w-4 h-4" /></button>
                  <button type="button" disabled aria-label={`Download ${inv.id} unavailable`} title="Unavailable: backend contract not verified" className="p-1.5 text-info hover:bg-info-bg rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Download className="w-4 h-4"  aria-hidden="true"/></button>
                  <button type="button" disabled aria-label={`Send ${inv.id} unavailable`} title="Unavailable: backend contract not verified" className="p-1.5 text-success hover:bg-success-bg rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Send className="w-4 h-4"  aria-hidden="true"/></button>
                  {inv.status === 'Paid' && <button type="button" disabled aria-label={`Refresh ${inv.id} unavailable`} title="Unavailable: backend contract not verified" className="p-1.5 text-warning hover:bg-warning-bg rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><RefreshCcw className="w-4 h-4"  aria-hidden="true"/></button>}
                  {inv.status === 'Pending' && <button type="button" disabled aria-label={`Cancel ${inv.id} unavailable`} title="Unavailable: backend contract not verified" className="p-1.5 text-danger hover:bg-danger-bg rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><XCircle className="w-4 h-4"  aria-hidden="true"/></button>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  );
}
