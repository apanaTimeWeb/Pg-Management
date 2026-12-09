import { OwnerRoomsDirectoryMain } from '@/app/frontend_owner/owner_rooms/rooms_directory/components/OwnerRoomsDirectoryMain';
import OwnerRoomsDirectoryMatrix from '@/app/frontend_owner/owner_rooms/rooms_directory/components/OwnerRoomsDirectoryMatrix';
export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  return view === 'overview' ? <OwnerRoomsDirectoryMatrix /> : <OwnerRoomsDirectoryMain />;
}
