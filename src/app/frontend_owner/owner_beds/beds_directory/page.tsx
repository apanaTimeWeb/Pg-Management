import OwnerBedsDirectoryMain from '@/app/frontend_owner/owner_beds/beds_directory/components/OwnerBedsDirectoryMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  const initialView = view === 'Available' || view === 'Occupied' || view === 'Maintenance' ? view : 'All';
  return <OwnerBedsDirectoryMain key={initialView} initialView={initialView} />;
}
