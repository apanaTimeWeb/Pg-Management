import { OwnerPropertiesDirectoryMain } from '@/app/frontend_owner/owner_properties/properties_directory/components/OwnerPropertiesDirectoryMain';
import OwnerPropertiesDirectoryOverview from '@/app/frontend_owner/owner_properties/properties_directory/components/OwnerPropertiesDirectoryOverview';
export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  return view === 'overview' ? <OwnerPropertiesDirectoryOverview /> : <OwnerPropertiesDirectoryMain />;
}
