import { createId } from '@/lib/utils/id';

/** Original monthly invoice object, constructed only after student dues/reward update. */
export function OwnerBillingRentCreateMonthlyInvoice(propertyId: string, student: { id: string }, invAmount: number, now: Date, currentMonthStr: string, isDiscounted: boolean) {
  return {
        id: createId('inv'),
        propertyId,
        studentId: student.id,
        amount: invAmount,
        status: 'pending',
        dueDate: new Date(now.getFullYear(), now.getMonth(), 5).toISOString(), // 5th of the month
        month: currentMonthStr,
        notes: isDiscounted ? 'Includes -20% Referral Bonus' : '',
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
        createdBy: 'system',
        updatedBy: 'system',
        isDeleted: false
      };
}
