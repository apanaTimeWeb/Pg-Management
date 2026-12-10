// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerBillingRentInvoicesSeedRecords(PROP_1_ID: string, PROP_2_ID: string, thisMonth: string, now: string) {
  return [
    { id: 'inv_1', propertyId: PROP_1_ID, studentId: 'student_1', month: thisMonth, amount: 8000, status: 'Paid', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_2', propertyId: PROP_1_ID, studentId: 'student_2', month: thisMonth, amount: 8000, status: 'Pending', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_3', propertyId: PROP_1_ID, studentId: 'student_3', month: thisMonth, amount: 8000, status: 'Paid', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_4', propertyId: PROP_1_ID, studentId: 'student_4', month: thisMonth, amount: 8000, status: 'Overdue', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_5', propertyId: PROP_1_ID, studentId: 'student_5', month: thisMonth, amount: 12000, status: 'Paid', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_6', propertyId: PROP_1_ID, studentId: 'student_6', month: thisMonth, amount: 6000, status: 'Overdue', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_7', propertyId: PROP_1_ID, studentId: 'student_7', month: thisMonth, amount: 6000, status: 'Paid', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_8', propertyId: PROP_2_ID, studentId: 'student_8', month: thisMonth, amount: 7500, status: 'Paid', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_9', propertyId: PROP_2_ID, studentId: 'student_9', month: thisMonth, amount: 7500, status: 'Paid', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_10', propertyId: PROP_2_ID, studentId: 'student_10', month: thisMonth, amount: 11000, status: 'Pending', dueDate: `${thisMonth}-05`, createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
