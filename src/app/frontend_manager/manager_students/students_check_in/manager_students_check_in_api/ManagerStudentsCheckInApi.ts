import type { ManagerCheckinVacantBed } from '../manager_students_check_in_types/ManagerStudentsCheckInTypes';
import type { BaseEntity } from '@/lib/storage/db';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { commitCheckin } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_api/ManagerStudentsCheckInCommitApi';

export const managerCheckinApi = {
  getVacantBeds: (propertyId: string): ManagerCheckinVacantBed[] => {
    if (!propertyId) return [];
    const rooms = db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.ROOMS).filter(r => r.propertyId === propertyId && !r.isDeleted);
    const roomIds = rooms.map(r => r.id);
    const beds = db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.BEDS).filter(b => roomIds.includes(b.roomId as string) && (b.status === 'vacant' || b.status === 'available' || b.status === 'Vacant') && !b.isDeleted);
    return beds.flatMap(b => {
      if (typeof b.roomId !== 'string') return [];
      const room = rooms.find(r => r.id === b.roomId);
      const number = room?.number || room?.roomNumber;
      return [{ ...b, roomId: b.roomId, roomNumber: typeof number === 'string' || typeof number === 'number' ? number : undefined, code: typeof b.code === 'string' ? b.code : undefined }];
    });
  },
  getCompatibilityScore: (roomId: string, currentStudentAnswers: unknown, newStudentAnswers: unknown) => {
    // Mock simple compatibility score
    // In real app, we would fetch existing occupying student answers in this room
    return Math.floor(Math.random() * 40) + 60; // 60-100 score
  },
  commitCheckin
};
