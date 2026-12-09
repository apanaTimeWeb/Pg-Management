import OwnerAttendanceRecordsStudentMain from '@/app/frontend_owner/owner_attendance/attendance_records/components/OwnerAttendanceRecordsStudentMain';
import { OwnerAttendanceRecordsStaffMain } from '@/app/frontend_owner/owner_attendance/attendance_records/components/OwnerAttendanceRecordsStaffMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  return view === 'staff' ? <OwnerAttendanceRecordsStaffMain key="staff" /> : <OwnerAttendanceRecordsStudentMain key="students" />;
}
