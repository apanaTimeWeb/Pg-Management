/** Narrow input shape for the original browser-store staff attendance lookup. */
export interface OwnerAttendanceRecordsStaffLookupInput {
  propertyId: string;
  staffUserId?: string;
  staffId?: string;
  date: string;
  isDeleted?: boolean;
}
