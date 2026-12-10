import { createId } from '@/lib/utils/id';

/** Original Finance record construction; preserves property/actor fields and independent timestamps. */
export function OwnerAccountingTransactionsCreateExpense(data: { propertyId?: string; category?: unknown; amount?: number; description?: string }, actorId: string) {
  const expense = {
    id: createId('exp'),
    propertyId: data.propertyId!,
    category: data.category as unknown,
    amount: data.amount!,
    date: new Date().toISOString(),
    description: data.description!,
    recordedBy: actorId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: actorId,
    updatedBy: actorId,
    isDeleted: false
  };
  return expense;
}
