import { createId } from '@/lib/utils/id';

/** Original spread-first bed construction; no storage read or write. */
export function OwnerBedsDirectoryCreateRecord<Data extends { actorId: string }>(data: Data) {
    const newBed = {
      ...data,
      id: createId('bed'),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: data.actorId,
      updatedBy: data.actorId,
      isDeleted: false
    };
    return newBed;
}
