import type { OwnerAttendanceRecordsStaffLookupInput } from '@/app/frontend_owner/owner_attendance/attendance_records/owner_attendance_records_types/OwnerAttendanceRecordsStaffLookupInput';

/** Existing first matching daily staff record, including the legacy staffId fallback. */
export function OwnerAttendanceRecordsFindStaffRecord<RecordType extends OwnerAttendanceRecordsStaffLookupInput>(records: RecordType[], propertyId: string, staffUserId: string, today: string): RecordType | undefined {
  return records.find(a => a.propertyId === propertyId && (a.staffUserId || a.staffId) === staffUserId && a.date === today && !a.isDeleted);
}
