'use client';
import { useState } from 'react';
import { Receipt, XCircle, RefreshCcw, Search, Filter, Download, Send, Eye } from 'lucide-react';
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/SuperadminBillingInvoices.types';
export function SuperadminBillingInvoicesList({ records, onSelect }: { records: readonly SuperadminBillingInvoicesRecord[]; onSelect: (record: SuperadminBillingInvoicesRecord) => void }) {
  const [search, setSearch] = useState('');
  const visibleRecords = records.filter(record => record.id.toLowerCase().includes(search.trim().toLowerCase()));
  return (
  <div className="flex flex-col h-full">
    <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-bg-page/50">
      <div className="flex items-center gap-3">
         <div className="p-2 rounded-xl bg-primary-subtle text-theme-primary"><Receipt className="w-6 h-6" /></div>
         <h2 className="text-xl font-black text-primary">Invoices</h2>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" aria-label="Search sample invoice number" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search Invoice No..." className="pl-9 pr-4 py-2 w-64 bg-card border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-theme-primary font-medium" />
        </div>
        <button disabled title="Unavailable: backend contract not verified" className="p-2 border border-border/50 bg-card rounded-xl text-secondary hover:text-primary motion-safe:transition-colors"><Filter className="w-4 h-4" /></button>
      </div>
    </div>

    <div className="flex-1 overflow-auto p-4">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="bg-bg-page/50 border-b border-border/50">
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Invoice Info</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">PG / Owner</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-right">Total Amount</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-center">Status</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/30">
          {records.length===0 && <tr><td colSpan={5} className="p-6 text-center text-text-secondary">No invoice sample records available.</td></tr>}
          {records.length > 0 && visibleRecords.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-text-secondary">No matching sample invoices.</td></tr>}
          {visibleRecords.map(inv => (
            <tr key={inv.id} className="hover:bg-bg-page/50 motion-safe:transition-colors">
              <td className="py-4 px-4">
                <div className="font-bold text-primary">{inv.id}</div>
                <div className="text-xs text-secondary font-medium">{inv.date} • {inv.plan}</div>
              </td>
              <td className="py-4 px-4 text-sm font-bold text-primary">{inv.pg}</td>
              <td className="py-4 px-4 text-right text-sm font-black text-primary">{inv.total}</td>
              <td className="py-4 px-4 text-center">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                  inv.status === 'Paid' ? 'bg-success-bg text-success' : 
                  inv.status === 'Pending' ? 'bg-warning-bg text-warning-fg' : 
                  'bg-danger-bg text-danger'
                }`}>
                  {inv.status}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button onClick={() => onSelect(inv)} className="p-1.5 text-theme-primary hover:bg-primary-subtle rounded-lg motion-safe:transition-colors tooltip" title="View Details"><Eye className="w-4 h-4" /></button>
                  <button disabled title="Unavailable: backend contract not verified" className="p-1.5 text-info hover:bg-info-bg rounded-lg motion-safe:transition-colors tooltip"><Download className="w-4 h-4" /></button>
                  <button disabled title="Unavailable: backend contract not verified" className="p-1.5 text-success hover:bg-success-bg rounded-lg motion-safe:transition-colors tooltip"><Send className="w-4 h-4" /></button>
                  {inv.status === 'Paid' && <button disabled title="Unavailable: backend contract not verified" className="p-1.5 text-warning hover:bg-warning-bg rounded-lg motion-safe:transition-colors tooltip"><RefreshCcw className="w-4 h-4" /></button>}
                  {inv.status === 'Pending' && <button disabled title="Unavailable: backend contract not verified" className="p-1.5 text-danger hover:bg-danger-bg rounded-lg motion-safe:transition-colors tooltip"><XCircle className="w-4 h-4" /></button>}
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
