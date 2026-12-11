import ManagerStudentsLeavesMain from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_components/ManagerStudentsLeavesMain';
import type { LeaveStatus } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_types/ManagerStudentsLeavesTypes';
const statuses: Record<string, LeaveStatus> = { pending: 'Pending', approved: 'Approved', active: 'Active Outing', returned: 'Returned', rejected: 'Rejected', overdue: 'Overdue Return' };
export default async function ManagerStudentsLeavesPage({ searchParams }: { searchParams: Promise<{status?: string}> }) {
 const { status } = await searchParams;
 return <ManagerStudentsLeavesMain initialStatus={status ? statuses[status] ?? 'All' : 'All'} />;
}
