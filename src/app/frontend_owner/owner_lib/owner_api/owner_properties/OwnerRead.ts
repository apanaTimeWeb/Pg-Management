// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerPropertiesDirectoryFilterByOwner } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryFilterByOwner';

import type { Property } from '@/app/frontend_owner/owner_lib/owner_api/owner_properties/OwnerTypes';

export function listAll(): Property[] {
  return db.getAll<Property>(STORAGE_KEYS.PROPERTIES).filter(p => !p.isDeleted);
}

export function listByOwner(ownerId: string): Property[] {
  const props = db.getAll<Property>(STORAGE_KEYS.PROPERTIES);
  return OwnerPropertiesDirectoryFilterByOwner(props, ownerId);
}

export function getById(id: string): Property | null {
  return db.getById<Property>(STORAGE_KEYS.PROPERTIES, id) || null;
}
