'use client';
import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { IndianRupee } from 'lucide-react';
import { useManagerFinanceFees } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_hooks/useManagerFinanceFees';
import type { StudentFee, ManagerFinanceFilter } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
import { mapInvoice, filterFees, calculateBalance } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_utils/ManagerFinanceFeesUtils';
import { ManagerFinanceFeesMetrics } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_components/ManagerFinanceFeesMetrics';
import { ManagerFinanceFeesList } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_components/ManagerFinanceFeesList';
import { ManagerFinanceFeesDetails } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_components/ManagerFinanceFeesDetails';
import { ManagerFinanceFeesPaymentModal } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_components/manager_finance_fees_modals/ManagerFinanceFeesPaymentModal';
export default function ManagerFinanceFeesMain({ initialFilter = 'all' }: { initialFilter?: ManagerFinanceFilter }) {
  const data = useManagerFinanceFees(initialFilter);
  const [searchTerm, setSearchTerm] = useState('');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  useEffect(() => { setSelectedId(null); setPaymentModalOpen(false); }, [data.selectedPropertyId]);
  const fees = data.invoices.map(mapInvoice);
  const selectedFee = fees.find(f => f.id === selectedId) ?? null;
  const filteredFees = filterFees(fees, searchTerm, data.filter);
  const handleRecordPayment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!data.authorized || !selectedFee || form.get('confirmation') !== 'PAY' || Number(form.get('amount')) !== calculateBalance(selectedFee.details)) return;
    if (data.handleMarkPaid(selectedFee.id, Number(form.get('amount')))) setPaymentModalOpen(false);
  };
  if (data.loading) return <div role="status" className="p-8 min-h-64 motion-safe:animate-pulse bg-card">Loading fee records…</div>;
  if (!data.selectedPropertyId) return <div className="p-8">Select an assigned property to view fees.</div>;
  if (!data.authorized) return <div role="alert" className="p-8">An assigned manager session is required.</div>;
  if (data.error) return <div role="alert" className="p-8">Unable to load fee records. <button onClick={data.loadData}>Retry</button></div>;
  return <div className="p-4 md:p-8 space-y-6 w-full flex flex-col">

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <IndianRupee className="w-6 h-6"/>
            </div>
            Fees & Dues Collection
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Manage operational fee collection, record payments, and follow-ups.</p>
        </div>
      </div>


  <p className="text-sm text-text-secondary">Existing browser-backed invoice records, not a verified server ledger. Today's collection and upcoming dues are unavailable without a verified transaction source.</p>
  <ManagerFinanceFeesMetrics fees={fees} />
  <div className="bg-card border border-border rounded-2xl flex flex-col lg:flex-row min-h-96 overflow-hidden">
    <ManagerFinanceFeesList filteredFees={filteredFees} selectedFee={selectedFee} setSelectedFee={(f: StudentFee) => { setSelectedId(f.id); setPaymentModalOpen(false); }} filterStatus={data.filter} setFilterStatus={data.setFilter} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
    <ManagerFinanceFeesDetails selectedFee={selectedFee} setPaymentModalOpen={setPaymentModalOpen} handleSendReminder={data.handleSendReminder} />
  </div>
  <ManagerFinanceFeesPaymentModal paymentModalOpen={paymentModalOpen} selectedFee={selectedFee} setPaymentModalOpen={setPaymentModalOpen} handleRecordPayment={handleRecordPayment} />
  </div>;
}
