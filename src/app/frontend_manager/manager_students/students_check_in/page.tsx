import ManagerStudentsCheckInMain from '@/app/frontend_manager/manager_students/students_check_in/components/ManagerStudentsCheckInMain';
export default async function ManagerStudentsCheckInPage({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  const { mode } = await searchParams;
  return <ManagerStudentsCheckInMain initialTab={mode === 'checkout' ? 'checkout' : 'checkin'} />;
}
