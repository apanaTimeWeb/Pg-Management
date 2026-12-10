import type { OwnerRoomsDirectorySortInput } from '@/app/frontend_owner/owner_rooms/rooms_directory/owner_rooms_directory_types/OwnerRoomsDirectoryInitializationTypes';

// Existing floor-first, room-number-second ordering.
export function compareOwnerRoomsDirectoryRooms(a: OwnerRoomsDirectorySortInput, b: OwnerRoomsDirectorySortInput): number {
                  if (a.floor !== b.floor) return (a.floor || 0) - (b.floor || 0);
                  return String(a.number || '').localeCompare(String(b.number || ''));
}
