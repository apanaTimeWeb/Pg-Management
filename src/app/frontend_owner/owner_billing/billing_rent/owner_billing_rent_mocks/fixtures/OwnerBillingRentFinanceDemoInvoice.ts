import { createId } from '@/lib/utils/id';

/** Original Finance auto-seed pending invoice, separate from monthly generation and S21E. */
export function OwnerBillingRentFinanceDemoInvoice(propId: string) {
  return {
    id: createId('inv'), propertyId: propId, studentId: 'dummy3', amount: 12000, status: 'pending', dueDate: new Date().toISOString(), month: 'August 2026',
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: 'system', updatedBy: 'system', isDeleted: false
  };
}
