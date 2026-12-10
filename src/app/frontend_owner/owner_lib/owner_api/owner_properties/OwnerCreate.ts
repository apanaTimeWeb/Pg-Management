// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';
import { plansApi } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/api/superadmin_plans_subscriptions.api';
import { listByOwner } from '@/app/frontend_owner/owner_lib/owner_api/owner_properties/OwnerRead';
import { calculateOwnerPropertiesDirectoryPlannedBeds } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryPlannedBeds';
import { generateOwnerPropertiesDirectoryRooms } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_api/OwnerPropertiesDirectoryGenerateRooms';

import type { Property } from '@/app/frontend_owner/owner_lib/owner_api/owner_properties/OwnerTypes';

export function OwnerCreate(data: Partial<Property> & { ownerId: string, generateRooms?: boolean, singleRoomsCount?: number, doubleRoomsCount?: number, tripleRoomsCount?: number }) {
  // Resolve real owner ID in case user.id was passed
  const owners = db.getAll<any>(STORAGE_KEYS.OWNERS);
  const ownerRecord = owners.find(o => o.userId === data.ownerId || o.id === data.ownerId);
  const realOwnerId = ownerRecord ? ownerRecord.id : data.ownerId;

  // 1. Subscription Check
  const activeProps = listByOwner(data.ownerId);
  const subs = db.getAll<any>(STORAGE_KEYS.SUBSCRIPTIONS);
  const ownerSub = subs.find(s => s.ownerId === realOwnerId && (s.status === 'Active' || s.status === 'active'));
  
  if (!ownerSub) {
    throw new Error('No active subscription found. Please purchase a plan first.');
  }

  const planId = ownerSub.planId;
  const plans = plansApi.listPlans();
  // Sometimes seeded plans are 'plan_gold' instead of 'gold' due to seed.ts difference, handle safely:
  const plan = plans.find(p => p.id === planId || `plan_${p.id}` === planId || p.id === `plan_${planId}`) || plans[0];
  
// @ts-expect-error
  if (activeProps.length >= plan.maxProperties) {
// @ts-expect-error
    throw new Error(`Subscription limit reached. Your plan allows max ${plan.maxProperties} properties.`);
  }

  // Existing Beds Calculation
  const allOwnerRooms = db.getAll<any>(STORAGE_KEYS.ROOMS).filter(r => activeProps.some(p => p.id === r.propertyId));
  const existingBedsCount = db.getAll<any>(STORAGE_KEYS.BEDS).filter(b => allOwnerRooms.some(r => r.id === b.roomId)).length;

  const newBedsCount = calculateOwnerPropertiesDirectoryPlannedBeds(data);

// @ts-expect-error
  if (existingBedsCount + newBedsCount > plan.maxBeds) {
// @ts-expect-error
    throw new Error(`Subscription limit reached. Your plan allows max ${plan.maxBeds} beds. You currently have ${existingBedsCount} beds, and are trying to add ${newBedsCount} more.`);
  }

  // 2. Generate slug if empty
  const slug = data.slug || data.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || createId('prop');

  const newProp: Property = {
    ...data,
    id: createId('prop'),
    ownerId: data.ownerId,
    name: data.name || 'New Property',
    slug,
    type: data.type || 'coed',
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
  db.insert(STORAGE_KEYS.PROPERTIES, newProp);

  generateOwnerPropertiesDirectoryRooms(data, newProp);

  // 4. Audit Log
// @ts-expect-error
  db.insert(STORAGE_KEYS.AUDIT_LOGS, {
    id: createId('aud'),
    action: 'PROPERTY_CREATED',
    actorId: data.ownerId,
    actorRole: 'owner',
    targetId: newProp.id,
// @ts-expect-error
    details: `Created property ${newPro(p as any).name}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: data.ownerId,
    updatedBy: data.ownerId,
    isDeleted: false
  } as unknown);

  return newProp;
}
