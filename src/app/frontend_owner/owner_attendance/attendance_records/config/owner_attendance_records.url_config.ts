/** Canonical frontend paths; no verified external attendance HTTP endpoint. */
const page = '/frontend_owner/owner_attendance/attendance_records';
export const OWNER_ATTENDANCE_RECORDS_ROUTES = { page, students: page, staff: page + '?view=staff' } as const;
