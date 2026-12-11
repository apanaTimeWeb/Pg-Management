import ManagerStudentsCheckInMain from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_components/ManagerStudentsCheckInMain';
export default async function ManagerStudentsCheckInPage({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  const { mode } = await searchParams;
  return <ManagerStudentsCheckInMain initialTab={mode === 'checkout' ? 'checkout' : 'checkin'} />;
}
