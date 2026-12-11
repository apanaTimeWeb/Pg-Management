import type { ExpenseRecord } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_types/ManagerFinanceExpensesTypes';
/** Original current-month grocery expense and per-student calculations. */
export function calculateExpenseMetrics(expenses: ExpenseRecord[], studentCount: number, now = new Date()) {
  const currentMonthExpenses = expenses.filter(expense => { const date = new Date(expense.date); return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear(); });
  const groceryExpenses = currentMonthExpenses.filter(expense => expense.category === 'kitchen_stock' || expense.category === 'groceries').reduce((sum, expense) => sum + Number(expense.amount), 0);
  return { groceryExpenses, costPerStudent: studentCount > 0 ? groceryExpenses / studentCount : 0 };
}
export function sortExpenses(expenses: ExpenseRecord[]) { return [...expenses].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()); }
