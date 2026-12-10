import { createId } from '@/lib/utils/id';

/** Existing browser-store record construction; spread all original input fields. */
export function OwnerPayrollDisbursementsCreatePayment<T extends Record<string, unknown>>(data: T) {
  const payment = {
    ...data,
    id: createId('pay'),
    status: 'Paid' as const,
    paymentDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: data.ownerId,
    updatedBy: data.ownerId,
    isDeleted: false
  };
  return payment;
}
