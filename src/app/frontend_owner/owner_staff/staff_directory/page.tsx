import OwnerStaffDirectoryMain from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  const selectedView = view === 'managers' || view === 'cooks' ? view : 'all';
  return <OwnerStaffDirectoryMain key={selectedView} view={selectedView} />;
}
