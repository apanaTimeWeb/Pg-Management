/** Existing mixed Finance aggregate calculation; no storage access or date filter. */
export function OwnerAccountingTransactionsExpenseTotal(expenses: { amount: number }[]) {
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  return totalExpenses;
}
