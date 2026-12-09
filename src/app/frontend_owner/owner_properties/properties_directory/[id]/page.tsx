import { OwnerPropertiesDirectoryDetailsMain } from '@/app/frontend_owner/owner_properties/properties_directory/components/OwnerPropertiesDirectoryDetailsMain';
export default function Page({ params }: { params: Promise<{ id: string }> }) { return <OwnerPropertiesDirectoryDetailsMain params={params} />; }
