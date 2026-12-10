import { createId } from '@/lib/utils/id';

/** Original spread-first room record construction; caller fields, ID and timestamps retained. */
export function OwnerRoomsDirectoryCreateRecord<Data extends { actorId: string }>(data: Data) {
    const newRoom = {
      ...data,
      id: createId('room'),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: data.actorId,
      updatedBy: data.actorId,
      isDeleted: false
    };
    return newRoom;
}
