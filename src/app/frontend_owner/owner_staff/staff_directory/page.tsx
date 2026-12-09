import { OwnerStaffDirectoryTeamMain } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryTeamMain';
import OwnerStaffDirectoryMain from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  if (view === 'team') return <OwnerStaffDirectoryTeamMain key="team" />;
  const selectedView = view === 'managers' || view === 'cooks' ? view : 'all';
  return <OwnerStaffDirectoryMain key={selectedView} view={selectedView} />;
}
