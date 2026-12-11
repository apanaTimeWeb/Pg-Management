import { describe, expect, it } from 'vitest';
import { calculateExpenseMetrics, sortExpenses } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_utils/ManagerFinanceExpensesUtils';
import { ExpenseFormSchema } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_schemas/ManagerFinanceExpensesSchemas';
import { expenseFixture } from '@/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_mocks/manager_finance_expenses_fixtures/manager_finance_expenses.fixtures';
describe('existing expense arithmetic', () => {
  it('counts both original grocery categories in the selected month', () => { expect(calculateExpenseMetrics(expenseFixture,3,new Date(2026,9,20))).toEqual({groceryExpenses:1500,costPerStudent:500}); });
  it('avoids division by zero', () => { expect(calculateExpenseMetrics(expenseFixture,0,new Date(2026,9,20)).costPerStudent).toBe(0); });
  it('sorts newest first without mutating original', () => { expect(sortExpenses(expenseFixture)[0]?.id).toBe('test-3'); expect(expenseFixture[0]?.id).toBe('test-1'); });
  it('rejects nonfinite and nonpositive amount', () => { for (const amount of ['Infinity','0','-5','invalid']) expect(ExpenseFormSchema.safeParse({category:'maintenance',description:'Test record',amount}).success).toBe(false); });
});
