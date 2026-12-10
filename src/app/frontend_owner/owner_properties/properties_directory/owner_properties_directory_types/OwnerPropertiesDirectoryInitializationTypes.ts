/** Minimal inputs consumed by the existing optional room/bed initialization. */
export interface OwnerPropertiesDirectoryRoomGenerationInput {
  generateRooms?: boolean;
  singleRoomsCount?: number;
  doubleRoomsCount?: number;
  tripleRoomsCount?: number;
  floorsCount?: number;
}
export interface OwnerPropertiesDirectoryRoomGenerationActorInput extends OwnerPropertiesDirectoryRoomGenerationInput {
  ownerId: string;
}
export interface OwnerPropertiesDirectoryCreatedPropertyInput {
  id: string;
  floorsCount: number;
  defaultDeposit: number;
}
