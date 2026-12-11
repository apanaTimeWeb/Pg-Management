import ManagerStudentsDirectoryMain from '@/app/frontend_manager/manager_students/students_directory/components/ManagerStudentsDirectoryMain';
import type { StudentStatus } from '@/app/frontend_manager/manager_students/students_directory/hooks/useManagerStudentsDirectory';
const statuses: Record<string, StudentStatus> = { active: 'Active', notice: 'Notice Period', leave: 'On Leave', checkedout: 'Checked Out', pending: 'Pending', suspended: 'Suspended' };
export default async function ManagerStudentsDirectoryPage({ searchParams }: { searchParams: Promise<{status?: string}> }) {
  const { status } = await searchParams;
  return <ManagerStudentsDirectoryMain initialStatus={status ? statuses[status] ?? 'All' : 'All'} />;
}
