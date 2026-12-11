'use client';
import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useManagerUrlPagination } from '@/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination';
import { ExpenseFormSchema } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_schemas/ManagerFinanceExpensesSchemas';
import type { ExpenseFormData, ExpenseRecord } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_types/ManagerFinanceExpensesTypes';
import { readManagerFinanceExpenses } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_api/ManagerFinanceExpensesApi';
/** Existing expense form is available for inspection; newly exposing the owner-backed write is blocked until authorization is verified. */
export function useManagerFinanceExpenses(selectedPropertyId: string | null, propsLoading: boolean, userId: string | undefined) {
  const [loading, setLoading] = useState(true);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
  const [studentCount, setStudentCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState(false);
  const [loadedScope, setLoadedScope] = useState('');
  const form = useForm<ExpenseFormData>({ resolver: zodResolver(ExpenseFormSchema), defaultValues: { category: 'maintenance', amount: '', description: '' } });
  const loadExpenses = useCallback(() => {
    if (propsLoading) return;
    setLoading(true); setError(false);
    try { const result = userId && selectedPropertyId ? readManagerFinanceExpenses(userId, selectedPropertyId) : { expenses: [], studentCount: 0 }; setExpenses(result.expenses); setStudentCount(result.studentCount); }
    catch { setExpenses([]); setStudentCount(0); setError(true); }
    finally { setLoadedScope((userId ?? '') + ':' + (selectedPropertyId ?? '')); setLoading(false); }
  }, [propsLoading, selectedPropertyId, userId]);
  useEffect(() => { loadExpenses(); }, [loadExpenses]);
  const { currentPage, setCurrentPage } = useManagerUrlPagination(1);
  const onModalOpen = () => { form.reset(); setIsModalOpen(true); };
  const onModalClose = () => { form.reset(); setIsModalOpen(false); };
  useEffect(() => { setIsModalOpen(false); }, [selectedPropertyId, userId]);
  const handleSubmit = form.handleSubmit(() => { toast.info('Expense saving is unavailable until manager write permission is verified.', { id: 'manager-expenses-write-blocked' }); });
  return { loading: loading || propsLoading || loadedScope !== (userId ?? '') + ':' + (selectedPropertyId ?? ''), expenses, studentCount, isModalOpen, onModalOpen, onModalClose, isSubmitting: false, form, currentPage, setCurrentPage, itemsPerPage: 10, handleSubmit, error, loadExpenses };
}
