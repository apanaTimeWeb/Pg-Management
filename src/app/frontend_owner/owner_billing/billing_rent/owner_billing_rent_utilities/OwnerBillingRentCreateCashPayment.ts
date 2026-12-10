import { createId } from '@/lib/utils/id';

/** Original Finance record construction; preserves property/actor fields and independent timestamps. */
export function OwnerBillingRentCreateCashPayment(data: { propertyId?: string; studentId?: string; amount?: number; method?: unknown; referenceNo?: string }, actorId: string) {
  const payment = {
    id: createId('pay'),
    propertyId: data.propertyId!,
    studentId: data.studentId!,
    amount: data.amount!,
    method: data.method as unknown,
    date: new Date().toISOString(),
    referenceNo: data.referenceNo,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: actorId,
    updatedBy: actorId,
    isDeleted: false
  };
  return payment;
}
