import { createId } from '@/lib/utils/id';

/** Original Finance auto-seed expense inputs; distinct from S21E role seed. */
export function OwnerAccountingTransactionsFinanceDemoExpenses() {
  const dummyExpenses = [
    { category: 'maintenance', amount: 4500, desc: 'Plumbing repair' },
    { category: 'electricity', amount: 12000, desc: 'Monthly EB Bill' },
    { category: 'staff_salary', amount: 45000, desc: 'Manager & Guard Salary' },
    { category: 'groceries', amount: 32000, desc: 'Mess Rations' },
    { category: 'water', amount: 3000, desc: 'Water Tanker' }
  ];
  return dummyExpenses;
}

/** Construct one record only at its original insert site. */
export function createOwnerAccountingTransactionsFinanceDemoExpense(propId: string, exp: { category: string; amount: number; desc: string }) {
  return {
      id: createId('exp'), propertyId: propId, category: exp.category as unknown, amount: exp.amount, date: new Date().toISOString(),
      description: exp.desc, recordedBy: 'system', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      createdBy: 'system', updatedBy: 'system', isDeleted: false
    };
}
