import type { OwnerStudentsDirectoryStoredRecords } from '@/app/frontend_owner/owner_students/students_directory/owner_students_directory_types/OwnerStudentsDirectoryProfileInputs';

// Existing owner-scoped student projection and user-only fallback.
export function projectOwnerStudentsDirectoryProfiles(studentProfiles: OwnerStudentsDirectoryStoredRecords, users: OwnerStudentsDirectoryStoredRecords, ownerProps: OwnerStudentsDirectoryStoredRecords, ownerId: string) {
    if (ownerProps.length === 0) {
      // Fallback: read from users directly
      return users
        .filter((u: any) => u.role === 'student' && u.ownerId === ownerId && !u.isDeleted)
        .map((u: any) => ({
          user: u,
          profile: {
            id: u.id,
            propertyId: u.propertyId,
            status: u.status === 'Active' ? 'active' : (u.status?.toLowerCase() || 'active'),
            duesAmount: u.duesAmount || 0,
            rentAmount: u.rentAmount || 8000,
            depositAmount: u.depositAmount || 10000,
            bedId: u.bedId || null,
            roomId: u.roomId || null,
            pgScore: u.pgScore || 75,
            moveInDate: u.createdAt?.slice(0,10) || null,
            userId: u.id,
            walletBalance: u.walletBalance || 0,
            createdAt: u.createdAt || new Date().toISOString(),
            updatedAt: u.updatedAt || new Date().toISOString(),
          }
        }));
    }

    return studentProfiles
      .filter((s: any) => ownerProps.includes(s.propertyId) && !s.isDeleted)
      .map((profile: any) => {
        const user = users.find((u: any) => u.id === profile.userId || u.id === profile.id) || {};
        return {
          user: { ...user, id: profile.userId || profile.id },
          profile: {
            id: profile.id,
            propertyId: profile.propertyId,
            status: profile.status || 'active',
            duesAmount: profile.duesAmount || 0,
            rentAmount: profile.rentAmount || 8000,
            depositAmount: profile.depositAmount || 10000,
            bedId: profile.bedId || null,
            roomId: profile.roomId || null,
            pgScore: profile.pgScore || 75,
            moveInDate: profile.moveInDate || profile.createdAt?.slice(0,10) || null,
            userId: profile.userId || profile.id,
            walletBalance: profile.walletBalance || 0,
            createdAt: profile.createdAt || new Date().toISOString(),
            updatedAt: profile.updatedAt || new Date().toISOString(),
          }
        };
      });
}
