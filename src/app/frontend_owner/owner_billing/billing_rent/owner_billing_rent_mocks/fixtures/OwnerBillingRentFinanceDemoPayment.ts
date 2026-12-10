import { createId } from '@/lib/utils/id';

/** Original Finance auto-seed UPI payment; constructed at first insertion. */
export function OwnerBillingRentFinanceDemoPayment(propId: string) {
  return {
    id: createId('pay'), propertyId: propId, studentId: 'dummy1', amount: 25000, method: 'upi', date: new Date().toISOString(),
    referenceNo: 'UPI123456789', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    createdBy: 'system', updatedBy: 'system', isDeleted: false
  };
}

/** Original Finance auto-seed bank payment; constructed at second insertion. */
export function createOwnerBillingRentFinanceDemoBankPayment(propId: string) {
  return {
    id: createId('pay'), propertyId: propId, studentId: 'dummy2', amount: 45000, method: 'bank_transfer', date: new Date().toISOString(),
    referenceNo: 'TRX987654321', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    createdBy: 'system', updatedBy: 'system', isDeleted: false
  };
}
