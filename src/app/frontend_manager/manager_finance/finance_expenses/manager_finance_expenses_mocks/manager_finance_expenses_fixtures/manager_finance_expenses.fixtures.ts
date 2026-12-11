import type { ExpenseRecord } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_types/ManagerFinanceExpensesTypes';
/** Synthetic test data; not a production fallback. */
export const expenseFixture: ExpenseRecord[] = [
  { id: 'test-1', propertyId: 'test-prop', category: 'kitchen_stock', amount: 1000, date: '2026-10-10T12:00:00', description: 'Synthetic grocery', recordedBy: 'test-actor' },
  { id: 'test-2', propertyId: 'test-prop', category: 'groceries', amount: 500, date: '2026-10-12T12:00:00', description: 'Synthetic grocery', recordedBy: 'test-actor' },
  { id: 'test-3', propertyId: 'test-prop', category: 'electricity', amount: 800, date: '2026-10-13T12:00:00', description: 'Synthetic electricity', recordedBy: 'test-actor' },
  { id: 'test-4', propertyId: 'test-prop', category: 'groceries', amount: 400, date: '2026-09-10T12:00:00', description: 'Synthetic old grocery', recordedBy: 'test-actor' },
];
