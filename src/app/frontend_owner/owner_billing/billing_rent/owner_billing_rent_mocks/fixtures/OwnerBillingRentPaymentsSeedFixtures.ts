// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerBillingRentPaymentsSeedRecords(PROP_1_ID: string, PROP_2_ID: string, now: string) {
  return [
    { id: 'pay_1', propertyId: PROP_1_ID, studentId: 'student_1', invoiceId: 'inv_1', amount: 8000, mode: 'UPI', status: 'Success', paidAt: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'pay_2', propertyId: PROP_1_ID, studentId: 'student_3', invoiceId: 'inv_3', amount: 8000, mode: 'Cash', status: 'Success', paidAt: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'pay_3', propertyId: PROP_1_ID, studentId: 'student_5', invoiceId: 'inv_5', amount: 12000, mode: 'Bank Transfer', status: 'Success', paidAt: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'pay_4', propertyId: PROP_1_ID, studentId: 'student_7', invoiceId: 'inv_7', amount: 6000, mode: 'UPI', status: 'Success', paidAt: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'pay_5', propertyId: PROP_2_ID, studentId: 'student_8', invoiceId: 'inv_8', amount: 7500, mode: 'Cash', status: 'Success', paidAt: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'pay_6', propertyId: PROP_2_ID, studentId: 'student_9', invoiceId: 'inv_9', amount: 7500, mode: 'UPI', status: 'Success', paidAt: now, createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
