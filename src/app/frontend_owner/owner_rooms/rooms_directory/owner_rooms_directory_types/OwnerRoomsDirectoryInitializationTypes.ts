/** Minimal structural inputs for existing room ordering and automatic bed generation. */
export interface OwnerRoomsDirectorySortInput {
  floor: number;
  number: string;
}

export interface OwnerRoomsDirectoryBedGenerationInput {
  sharing: number;
  actorId: string;
}

export interface OwnerRoomsDirectoryCreatedRoomInput {
  id: string;
  propertyId: string;
}

export type OwnerRoomsDirectoryGeneratedBedStatus = 'available';

export interface OwnerRoomsDirectoryGeneratedBedInput {
  roomId: string;
  propertyId: string;
  code: string;
  status: OwnerRoomsDirectoryGeneratedBedStatus;
  actorId: string;
}

/** Existing host bed creation dependency; not a new service or transport. */
export interface OwnerRoomsDirectoryBedCreationDependency {
  create(data: OwnerRoomsDirectoryGeneratedBedInput): unknown;
}
