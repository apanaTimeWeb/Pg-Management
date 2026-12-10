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

/** Only fields read by the original property record constructor; extra input fields remain spread. */
export interface OwnerPropertiesDirectoryCreateRecordInput {
  ownerId: string;
  slug?: string;
  name?: string;
  type?: 'boys' | 'girls' | 'coed';
  address?: string;
  city?: string;
  pincode?: string;
  landmark?: string;
  description?: string;
  contactName?: string;
  contactPhone?: string;
  floorsCount?: number;
  amenities?: string[];
  nightEntryTime?: string;
  noticePeriodDays?: number;
  messEnabled?: boolean;
  visitorCutoff?: string;
  defaultDeposit?: number;
  rentCycleDate?: number;
  photos?: string[];
  bedsPlanned?: number;
}
