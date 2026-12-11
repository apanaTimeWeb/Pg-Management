// @ts-nocheck
// RESPONSIBILITY: Renders the ManagerFinanceExpensesMain component.
'use client';
import { AlertCircle, Loader2 } from 'lucide-react';

import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import { useManagerSession } from '@/app/frontend_manager/manager_components/manager_hooks/useManagerSession';
import { useManagerFinanceExpenses } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_hooks/useManagerFinanceExpenses';
import { ManagerFinanceExpensesHeader } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_components/ManagerFinanceExpensesHeader';
import { ManagerFinanceExpensesList } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_components/ManagerFinanceExpensesList';
import { ManagerFinanceExpensesModal } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_components/manager_finance_expenses_modals/ManagerFinanceExpensesModal';
import { categoryLabels } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_constants/ManagerFinanceExpensesConstants';
import { calculateExpenseMetrics, sortExpenses } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_utils/ManagerFinanceExpensesUtils';
export function ManagerFinanceExpensesMain() {
  const user = useManagerSession();
  const { selectedPropertyId, loading: propsLoading } = useManagerPropertyContext();
  const authorized = !!user && user.role === 'manager' && !!selectedPropertyId && !!user.assignedPropertyIds?.includes(selectedPropertyId);
  const {
    loading, expenses, studentCount,
    isModalOpen, onModalOpen, onModalClose,
    isSubmitting,
    form,
    currentPage, setCurrentPage, itemsPerPage,
    handleSubmit, error, loadExpenses
  } = useManagerFinanceExpenses(authorized ? selectedPropertyId : null, propsLoading, authorized ? user.id : undefined);
  if (propsLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-primary motion-safe:animate-spin" />
      </div>
    );
  }
  if (!selectedPropertyId) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-center">
        <AlertCircle className="w-16 h-16 text-warning mb-4" />
        <h2 className="text-xl font-bold text-primary">Property Required</h2>
        <p className="text-secondary mt-2">Please select a property from the top menu to view or log expenses.</p>
      </div>
    );
  }
  if (!authorized) return <div role="alert" className="p-8">An assigned manager session is required.</div>;
  if (error) return <div role="alert" className="p-8">Unable to load expense records. <button onClick={loadExpenses}>Retry</button></div>;
  const { groceryExpenses, costPerStudent } = calculateExpenseMetrics(expenses, studentCount);
  const sortedExpenses = sortExpenses(expenses);
  const totalPages = Math.ceil(sortedExpenses.length / itemsPerPage);

  const paginatedData = sortedExpenses.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  return (
    <div className="space-y-6 pb-20 p-4 md:p-8">
      <p role="status" className="text-sm text-secondary">The existing expense reader is owner-scoped. Returned records and totals are not a verified complete manager ledger. Saving is unavailable pending manager authorization.</p>
      <ManagerFinanceExpensesHeader 
        groceryExpenses={expenses.length ? groceryExpenses : null}
        costPerStudent={expenses.length ? costPerStudent : null}
        studentCount={studentCount}
        setIsModalOpen={onModalOpen}

      />
      <ManagerFinanceExpensesList 
        expenses={expenses}
        paginatedData={paginatedData}
        categoryLabels={categoryLabels}
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
      <ManagerFinanceExpensesModal 
        isModalOpen={isModalOpen}
        onModalClose={onModalClose}
        isSubmitting={isSubmitting}
        form={form}
        handleSubmit={handleSubmit}
        categoryLabels={categoryLabels}
      />

    </div>
  );
}