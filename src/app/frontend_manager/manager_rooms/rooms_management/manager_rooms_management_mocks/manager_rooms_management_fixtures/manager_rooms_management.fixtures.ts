import type { RoomData } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
/** Synthetic test fixture; never used as production fallback. */
export const managerRoomsManagementFixture: RoomData[] = [
  { id: 'room-test-1', roomNumber: '101', floor: 'Floor 1', building: 'Main Block', roomType: '3 Sharing', capacity: 3, beds: [
    { id: 'bed-test-1', bedName: '101-A', status: 'Occupied', student: 'Test Student', studentId: 'student-test-1', rent: 5000 },
    { id: 'bed-test-2', bedName: '101-B', status: 'Available', rent: 5000 },
    { id: 'bed-test-3', bedName: '101-C', status: 'Maintenance', rent: 5000 },
  ] },
  { id: 'room-test-2', roomNumber: '201', floor: 'Floor 2', building: 'Main Block', roomType: '1 Sharing', capacity: 1, beds: [{ id: 'bed-test-4', bedName: '201-A', status: 'Available', rent: 6000 }] },
];
