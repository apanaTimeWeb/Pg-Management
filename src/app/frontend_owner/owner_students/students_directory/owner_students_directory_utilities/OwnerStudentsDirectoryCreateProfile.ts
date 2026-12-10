import type { OwnerStudentsDirectoryProfileInput } from '@/app/frontend_owner/owner_students/students_directory/owner_students_directory_types/OwnerStudentsDirectoryProfileInputs';

// Existing student profile construction; called after the original user insertion.
export function createOwnerStudentsDirectoryProfile(data: OwnerStudentsDirectoryProfileInput, userId: string) {
    // 3. Create Student Profile
    const profileId = 'stu_' + Date.now();
    const newProfile = {
      id: profileId,
      userId: userId,
      propertyId: data.propertyId,
      roomId: data.roomId || null,
      bedId: data.bedId || null,
      status: 'active',
      rentAmount: Number(data.rentAmount) || 8000,
      depositAmount: Number(data.depositAmount) || 10000,
      duesAmount: 0,
      pgScore: 100,
      moveInDate: data.moveInDate || new Date().toISOString().slice(0,10),
      walletBalance: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return { profileId, newProfile };
}
