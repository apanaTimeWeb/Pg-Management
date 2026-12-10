// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerAccountingTransactionsExpensesSeedRecords(PROP_1_ID: string, PROP_2_ID: string, thisMonth: string, now: string) {
  return [
    { id: 'exp_1', propertyId: PROP_1_ID, category: 'staff_salary', description: 'Manager salary', amount: 25000, date: `${thisMonth}-01`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'exp_2', propertyId: PROP_1_ID, category: 'staff_salary', description: 'Cook salary', amount: 15000, date: `${thisMonth}-01`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'exp_3', propertyId: PROP_1_ID, category: 'groceries', description: 'Monthly grocery purchase', amount: 18000, date: `${thisMonth}-03`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'exp_4', propertyId: PROP_1_ID, category: 'electricity', description: 'Electricity bill', amount: 8500, date: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'exp_5', propertyId: PROP_1_ID, category: 'maintenance', description: 'Plumbing repair', amount: 3500, date: `${thisMonth}-08`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'exp_6', propertyId: PROP_2_ID, category: 'staff_salary', description: 'Warden salary', amount: 18000, date: `${thisMonth}-01`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'exp_7', propertyId: PROP_2_ID, category: 'groceries', description: 'Monthly grocery', amount: 12000, date: `${thisMonth}-03`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'exp_8', propertyId: PROP_2_ID, category: 'electricity', description: 'Electricity bill', amount: 5500, date: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
