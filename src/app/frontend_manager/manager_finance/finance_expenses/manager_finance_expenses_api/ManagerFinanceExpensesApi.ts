/** Existing legacy service. The read method is owner-scoped, not a verified manager authorization contract. */
import { api } from '@/app/frontend_manager/manager_lib/manager_api/ManagerApi';
import type { ExpenseRecord, ExpenseFormData } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_types/ManagerFinanceExpensesTypes';
export function readManagerFinanceExpenses(actorId: string, propertyId: string): { expenses: ExpenseRecord[]; studentCount: number } {
  const stats = api.finance.getStats(actorId, propertyId);
  return { expenses: stats.expenses.filter(expense => expense.propertyId === propertyId), studentCount: api.managerOperations.listStudents(propertyId).length };
}
/** Retained original mutation for contract-aware integration. Do not activate from this migrated route until manager write authorization is established. */
export function createManagerFinanceExpense(data: ExpenseFormData, actorId: string, propertyId: string) {
  api.finance.createExpense({ propertyId, category: data.category as Parameters<typeof api.finance.createExpense>[0]['category'], amount: Number(data.amount), description: data.description }, actorId);
}
