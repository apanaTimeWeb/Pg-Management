import { createId } from '@/lib/utils/id';

/** Existing staff attendance record construction after the original daily lookup. */
export function OwnerAttendanceRecordsCreateStaffRecord(propertyId: string, staffUserId: string, today: string) {
  const record = {
    id: createId('att'),
    propertyId,
    staffUserId,
    date: today,
    status: 'present' as const,
    markedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: staffUserId,
    updatedBy: staffUserId,
    isDeleted: false
  };
  return record;
}
