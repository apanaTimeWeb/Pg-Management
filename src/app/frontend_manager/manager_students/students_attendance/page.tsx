import ManagerStudentsAttendanceMain from '@/app/frontend_manager/manager_students/students_attendance/manager_students_attendance_components/ManagerStudentsAttendanceMain';
export default async function ManagerStudentsAttendancePage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  return <ManagerStudentsAttendanceMain initialTab={type === 'staff' ? 'staff' : 'students'} />;
}
