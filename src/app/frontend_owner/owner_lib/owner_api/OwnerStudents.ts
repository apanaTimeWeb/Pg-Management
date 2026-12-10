// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { projectOwnerStudentsDirectoryProfiles } from '@/app/frontend_owner/owner_students/students_directory/owner_students_directory_utilities/OwnerStudentsDirectoryProfileProjection';
import { createOwnerStudentsDirectoryProfile } from '@/app/frontend_owner/owner_students/students_directory/owner_students_directory_utilities/OwnerStudentsDirectoryCreateProfile';

export const studentsApi = {
  listByOwner: (ownerId: string) => {
    // Get student profiles from spg_students
    const studentProfiles = db.getAll<any>(STORAGE_KEYS.STUDENTS);
    // Get all users to merge name/phone/email etc
    const users = db.getAll<any>(STORAGE_KEYS.USERS);
    // Get properties for this owner
    const ownerProps = db.getAll<any>(STORAGE_KEYS.PROPERTIES)
      .filter((p: any) => p.ownerId === ownerId)
      .map((p: any) => p.id);
    
    return projectOwnerStudentsDirectoryProfiles(studentProfiles, users, ownerProps, ownerId);
  },

  create: (data: any, ownerId: string) => {
    // 1. Check if email already exists
    const users = db.getAll<any>(STORAGE_KEYS.USERS);
    if (users.some((u: any) => u.email === data.email && !u.isDeleted)) {
      throw new Error('A user with this email already exists.');
    }

    // 2. Create User
    const userId = 'usr_' + Date.now();
    const newUser = {
      id: userId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password || 'Student@123',
      role: 'student',
      status: 'Active',
      ownerId: ownerId,
      propertyId: data.propertyId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: ownerId,
      updatedBy: ownerId,
      isDeleted: false
    };
    db.insert(STORAGE_KEYS.USERS, newUser);

    const { profileId, newProfile } = createOwnerStudentsDirectoryProfile(data, userId);
    db.insert(STORAGE_KEYS.STUDENTS, newProfile);

    // 4. Update Bed Status if assigned
    if (data.bedId) {
      db.update(STORAGE_KEYS.BEDS, data.bedId, {
        status: 'occupied',
        studentId: profileId,
        updatedAt: new Date().toISOString()
      });
    }

    return { user: newUser, profile: newProfile };
  },

  getById: (id: string) => {
    const profile = db.getById<any>(STORAGE_KEYS.STUDENTS, id);
    const user = db.getById<any>(STORAGE_KEYS.USERS, profile?.userId || id) || {};
    return {
      profile: profile || {},
      user,
      documents: []
    };
  },

  seedMocksIfEmpty: (_ownerId: string) => {},

  markNotice: (id: string, _ownerId: string) => {
    const profiles = db.getAll<any>(STORAGE_KEYS.STUDENTS);
    const idx = profiles.findIndex((s: any) => s.id === id);
    if (idx !== -1) {
      profiles[idx].status = 'on_notice';
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(profiles));
    }
  },

  checkout: (id: string, _ownerId: string) => {
    const profiles = db.getAll<any>(STORAGE_KEYS.STUDENTS);
    const idx = profiles.findIndex((s: any) => s.id === id);
    if (idx !== -1) {
      profiles[idx].status = 'checked_out';
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(profiles));
    }
    // Also free the bed
    const beds = db.getAll<any>(STORAGE_KEYS.BEDS);
    const profile = profiles[idx];
    if (profile?.bedId) {
      const bidx = beds.findIndex((b: any) => b.id === profile.bedId);
      if (bidx !== -1) {
        beds[bidx].status = 'Vacant';
        beds[bidx].studentId = null;
        localStorage.setItem(STORAGE_KEYS.BEDS, JSON.stringify(beds));
      }
    }
  }
};
