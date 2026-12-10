// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerAttendanceRecordsCreateStaffRecord } from '@/app/frontend_owner/owner_attendance/attendance_records/owner_attendance_records_utilities/OwnerAttendanceRecordsCreateStaffRecord';
import { OwnerAttendanceRecordsFindStaffRecord } from '@/app/frontend_owner/owner_attendance/attendance_records/owner_attendance_records_utilities/OwnerAttendanceRecordsFindStaffRecord';

import type { BaseEntity } from '@/lib/types';

export interface StaffAttendance extends BaseEntity {
  propertyId: string;
  staffUserId?: string; staffId?: string; // the userId of the staff
  date: string; // YYYY-MM-DD
  status: 'present';
  markedAt: string; // ISO timestamp
}

export const attendanceApi = {
  markPresent: (propertyId: string, staffUserId: string): StaffAttendance => {
    const today = new Date().toISOString().split('T')[0];
    
    // Check if already marked
    const existing = OwnerAttendanceRecordsFindStaffRecord(db.getAll<StaffAttendance>(STORAGE_KEYS.STAFF_ATTENDANCE || 'spg_staff_attendance'), propertyId, staffUserId, today);
      
    if (existing) return existing;

    const record: StaffAttendance = OwnerAttendanceRecordsCreateStaffRecord(propertyId, staffUserId, today);

    db.insert(STORAGE_KEYS.STAFF_ATTENDANCE || 'spg_staff_attendance', record);
    return record;
  },

  getTodayStatus: (propertyId: string, staffUserId: string): boolean => {
    const today = new Date().toISOString().split('T')[0];
    const existing = OwnerAttendanceRecordsFindStaffRecord(db.getAll<StaffAttendance>(STORAGE_KEYS.STAFF_ATTENDANCE || 'spg_staff_attendance'), propertyId, staffUserId, today);
    return !!existing;
  },

  getAttendanceByOwner: (ownerId: string, date: string): StaffAttendance[] => {
    // Get all properties for this owner
    const properties = db.getAll<any>(STORAGE_KEYS.PROPERTIES).filter(p => p.ownerId === ownerId && !p.isDeleted);
    const propertyIds = properties.map(p => p.id);
    
    return db.getAll<StaffAttendance>(STORAGE_KEYS.STAFF_ATTENDANCE || 'spg_staff_attendance')
      .filter(a => propertyIds.includes(a.propertyId) && a.date === date && !a.isDeleted);
  }
};
