'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { toast } from 'sonner';
import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import { useManagerSession } from '@/app/frontend_manager/manager_components/manager_hooks/useManagerSession';
import { useManagerUrlPagination } from '@/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination';
import type { EnrichedInvoice, ManagerFinanceFilter, UseManagerFinanceReturn } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
import { listManagerFinanceFees, settleManagerFinanceFeesCash } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_api/ManagerFinanceFeesApi';
export function useManagerFinanceFees(initialFilter: ManagerFinanceFilter = 'all'): UseManagerFinanceReturn {
  const { selectedPropertyId, loading: ctxLoading } = useManagerPropertyContext();
  const user = useManagerSession();
  const authorized = !!user && user.role === 'manager' && !!selectedPropertyId && !!user.assignedPropertyIds?.includes(selectedPropertyId);
  const scope = authorized ? user.id + ':' + selectedPropertyId : '';
  const [invoices, setInvoices] = useState<EnrichedInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [loadedProperty, setLoadedProperty] = useState('');
  const [filter, setFilter] = useState<ManagerFinanceFilter>(initialFilter);
  const { currentPage, setCurrentPage } = useManagerUrlPagination(1);
  const writing = useRef(false);
  const loadData = useCallback(() => {
    if (ctxLoading) return;
    setLoading(true); setError(false);
    try { setInvoices(authorized && selectedPropertyId ? listManagerFinanceFees(selectedPropertyId) : []); }
    catch { setInvoices([]); setError(true); }
    finally { setLoadedProperty(scope); setLoading(false); }
  }, [selectedPropertyId, ctxLoading, authorized, scope]);
  useEffect(() => { loadData(); }, [loadData]);
  useEffect(() => { setFilter(initialFilter); }, [initialFilter]);
  const handleMarkPaid = (invId: string, amount: number): boolean => {
    if (writing.current || !user || user.role !== 'manager' || !selectedPropertyId || !user.assignedPropertyIds?.includes(selectedPropertyId)) return false;
    writing.current = true;
    try {
      const saved = settleManagerFinanceFeesCash(selectedPropertyId, user.id, invId, amount);
      if (!saved) { toast.error('Invoice has changed or is not eligible for full cash settlement.', { id: 'manager-fees-payment-invalid-' + invId }); return false; }
      toast.success('Full cash settlement recorded in the existing local store.', { id: 'manager-fees-payment-' + invId });
      loadData(); return true;
    } catch { toast.error('Payment result could not be confirmed. Reload and verify before retrying.', { id: 'manager-fees-payment-error-' + invId }); loadData(); return false; }
    finally { writing.current = false; }
  };
  const handleSendReminder = (_studentName: string) => { toast.info('Reminder delivery is not connected.', { id: 'manager-fees-reminder-unavailable' }); };
  const filtered = invoices.filter(inv => filter === 'all' || inv.status === filter);
  return { invoices, stats: null, loading: loading || ctxLoading || loadedProperty !== scope, error, filter, setFilter, currentPage, setCurrentPage, totalPages: Math.ceil(filtered.length / 10), paginatedData: filtered.slice((currentPage - 1) * 10, currentPage * 10), handleMarkPaid, handleSendReminder, selectedPropertyId, ctxLoading, loadData, authorized };
}
