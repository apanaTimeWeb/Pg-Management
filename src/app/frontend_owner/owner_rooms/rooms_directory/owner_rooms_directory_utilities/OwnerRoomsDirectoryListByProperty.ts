import { compareOwnerRoomsDirectoryRooms } from '@/app/frontend_owner/owner_rooms/rooms_directory/owner_rooms_directory_utilities/OwnerRoomsDirectorySort';
import type { OwnerRoomsDirectorySortInput } from '@/app/frontend_owner/owner_rooms/rooms_directory/owner_rooms_directory_types/OwnerRoomsDirectoryInitializationTypes';

/** Existing property/non-deleted selection followed by the existing S22C comparator. */
export function OwnerRoomsDirectoryListByProperty<RecordType extends OwnerRoomsDirectorySortInput & { propertyId: string; isDeleted?: boolean }>(OwnerRooms: RecordType[], propertyId: string): RecordType[] {
    return OwnerRooms.filter(r => r.propertyId === propertyId && !r.isDeleted)
                .sort(compareOwnerRoomsDirectoryRooms);
}
