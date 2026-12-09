import { redirect } from 'next/navigation';
import { OWNER_ATTENDANCE_RECORDS_ROUTES as routes } from '@/app/frontend_owner/owner_attendance/attendance_records/config/owner_attendance_records.url_config';

/** Preserve the old owner_attendance entry's staff monitoring destination. */
export default function Page() { redirect(routes.staff); }
