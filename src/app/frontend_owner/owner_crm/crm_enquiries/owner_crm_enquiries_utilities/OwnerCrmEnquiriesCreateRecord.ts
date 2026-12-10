import { createId } from '@/lib/utils/id';

/** Existing public enquiry record construction; retain every supplied field and original spread order. */
export function OwnerCrmEnquiriesCreateRecord<Input extends Record<string, unknown>>(data: Input) {
  const enq = {
    id: createId('enq'),
    ...data,
    status: 'new' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: 'public',
    updatedBy: 'public',
    isDeleted: false
  };
  return enq;
}
