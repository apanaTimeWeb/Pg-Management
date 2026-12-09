import { OwnerRoomsDirectoryDetailsMain } from '@/app/frontend_owner/owner_rooms/rooms_directory/components/OwnerRoomsDirectoryDetailsMain';
export default function Page({ params }: { params: Promise<{ id: string }> }) { return <OwnerRoomsDirectoryDetailsMain params={params} />; }
