// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerBedsDirectoryCreateRecord } from '@/app/frontend_owner/owner_beds/beds_directory/owner_beds_directory_utilities/OwnerBedsDirectoryCreateRecord';
import { OwnerBedsDirectoryListByRoom } from '@/app/frontend_owner/owner_beds/beds_directory/owner_beds_directory_utilities/OwnerBedsDirectoryListByRoom';
import { OwnerBedsDirectoryListByProperty } from '@/app/frontend_owner/owner_beds/beds_directory/owner_beds_directory_utilities/OwnerBedsDirectoryListByProperty';

import type { BaseEntity } from '@/lib/types';

export type BedStatus = 'available' | 'occupied' | 'reserved' | 'maintenance' | 'blocked';

export interface Bed extends BaseEntity {
  roomId: string;
  propertyId: string;
  code: string; // e.g., 'A', 'B', 'C'
  status: BedStatus;
  studentId?: string; // Optional reference if occupied
}

export const bedsApi = {
  listByRoom: (roomId: string): Bed[] => {
    const OwnerBeds = db.getAll<Bed>(STORAGE_KEYS.BEDS);
    return OwnerBedsDirectoryListByRoom(OwnerBeds, roomId);
  },

  listByProperty: (propertyId: string): Bed[] => {
    const OwnerBeds = db.getAll<Bed>(STORAGE_KEYS.BEDS);
    return OwnerBedsDirectoryListByProperty(OwnerBeds, propertyId);
  },

  getById: (id: string): Bed | null => {
    return db.getById<Bed>(STORAGE_KEYS.BEDS, id) || null;
  },

  create: (data: Omit<Bed, keyof BaseEntity | 'id'> & { actorId: string }): Bed => {
// @ts-expect-error
    const newBed: Bed = OwnerBedsDirectoryCreateRecord(data);
    db.insert(STORAGE_KEYS.BEDS, newBed);
    return newBed;
  },

  updateStatus: (id: string, status: BedStatus, actorId: string): Bed | null => {
    return db.update<Bed>(STORAGE_KEYS.BEDS, id, { 
      status, 
      updatedAt: new Date().toISOString(), 
      updatedBy: actorId 
    });
  }
};
