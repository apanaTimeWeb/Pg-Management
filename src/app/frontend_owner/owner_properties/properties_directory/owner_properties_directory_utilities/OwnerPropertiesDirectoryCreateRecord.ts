import { createId } from '@/lib/utils/id';
import type { OwnerPropertiesDirectoryCreateRecordInput } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_types/OwnerPropertiesDirectoryInitializationTypes';

/** Original property defaults and ID/timestamp ordering, without storage access. */
export function OwnerPropertiesDirectoryCreateRecord<Data extends OwnerPropertiesDirectoryCreateRecordInput>(data: Data) {
  // 2. Generate slug if empty
  const slug = data.slug || data.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || createId('prop');

  const newProp = {
    ...data,
    id: createId('prop'),
    ownerId: data.ownerId,
    name: data.name || 'New Property',
    slug,
    type: data.type || ('coed' as const),
    address: data.address || '',
    city: data.city || '',
    pincode: data.pincode || '',
    landmark: data.landmark || '',
    description: data.description || '',
    contactName: data.contactName || '',
    contactPhone: data.contactPhone || '',
    floorsCount: data.floorsCount || 0,
    amenities: data.amenities || [],
    nightEntryTime: data.nightEntryTime || '23:00',
    noticePeriodDays: data.noticePeriodDays || 30,
    messEnabled: data.messEnabled ?? false,
    visitorCutoff: data.visitorCutoff || '20:00',
    defaultDeposit: data.defaultDeposit || 0,
    rentCycleDate: data.rentCycleDate || 1,
    photos: data.photos || [],
    bedsPlanned: data.bedsPlanned || (data.floorsCount ? data.floorsCount * 10 : 0),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: data.ownerId,
    updatedBy: data.ownerId,
    isDeleted: false
  };
  return newProp;
}
