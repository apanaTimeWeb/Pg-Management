import { OwnerStudentsDirectoryMain } from '@/app/frontend_owner/owner_students/students_directory/components/OwnerStudentsDirectoryMain';
import OwnerStudentsDirectoryOverview from '@/app/frontend_owner/owner_students/students_directory/components/OwnerStudentsDirectoryOverview';
import OwnerStudentsDirectoryStatusView from '@/app/frontend_owner/owner_students/students_directory/components/OwnerStudentsDirectoryStatusView';
export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  if (view === 'overview') return <OwnerStudentsDirectoryOverview />;
  if (view === 'Active' || view === 'Pending' || view === 'Notice Period' || view === 'Checked Out') return <OwnerStudentsDirectoryStatusView key={view} initialView={view} />;
  return <OwnerStudentsDirectoryMain />;
}
