// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerSecurityDepositRecordsSeedRecords(PROP_1_ID: string, PROP_2_ID: string, now: string) {
  return [
    { id: 'dep_1', propertyId: PROP_1_ID, studentId: 'student_1', amount: 10000, status: 'Active', paidDate: '2024-01-01', refundDate: null, deductions: [], refundAmount: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_2', propertyId: PROP_1_ID, studentId: 'student_2', amount: 10000, status: 'Active', paidDate: '2024-01-15', refundDate: null, deductions: [], refundAmount: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_3', propertyId: PROP_1_ID, studentId: 'student_3', amount: 10000, status: 'Active', paidDate: '2024-02-01', refundDate: null, deductions: [], refundAmount: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_4', propertyId: PROP_1_ID, studentId: 'student_4', amount: 10000, status: 'Active', paidDate: '2024-02-10', refundDate: null, deductions: [{ reason: 'Wall damage', amount: 1500 }], refundAmount: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_5', propertyId: PROP_1_ID, studentId: 'student_5', amount: 15000, status: 'Active', paidDate: '2024-02-20', refundDate: null, deductions: [], refundAmount: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_6', propertyId: PROP_1_ID, studentId: 'student_6', amount: 8000, status: 'Refund Pending', paidDate: '2024-03-01', refundDate: null, deductions: [{ reason: 'Pending rent', amount: 500 }, { reason: 'Curtain damage', amount: 300 }], refundAmount: 7200, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_7', propertyId: PROP_1_ID, studentId: 'student_7', amount: 8000, status: 'Active', paidDate: '2024-03-05', refundDate: null, deductions: [], refundAmount: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_8', propertyId: PROP_2_ID, studentId: 'student_8', amount: 8000, status: 'Active', paidDate: '2024-01-20', refundDate: null, deductions: [], refundAmount: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_9', propertyId: PROP_2_ID, studentId: 'student_9', amount: 8000, status: 'Active', paidDate: '2024-02-05', refundDate: null, deductions: [], refundAmount: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'dep_10', propertyId: PROP_2_ID, studentId: 'student_10', amount: 8000, status: 'Refunded', paidDate: '2024-02-25', refundDate: '2024-08-10', deductions: [{ reason: 'Cleaning charge', amount: 500 }], refundAmount: 7500, createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
