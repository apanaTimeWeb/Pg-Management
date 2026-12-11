/** Existing synchronous host adapter. No network endpoint or write operation is invented. */
import { api } from '@/app/frontend_manager/manager_lib/manager_api/ManagerApi';
import type { RoomData, BedData, BedStatus } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
import { managerRoomsManagementSchema } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_schemas/ManagerRoomsManagementSchemas';
export function listManagerRoomsManagement(propertyId: string): RoomData[] {
      const allRooms = api.rooms.listByProperty(propertyId);
      const allStudents = api.managerOperations.listStudents(propertyId);
      
      const enhanced: RoomData[] = allRooms.map((r) => {
        const beds = api.beds.listByRoom(r.id);
        const mappedBeds: BedData[] = beds.map(b => {
          let statusStr: BedStatus = 'Available';
          if (b.status === 'occupied') statusStr = 'Occupied';
          else if (b.status === 'reserved') statusStr = 'Reserved';
          else if (b.status === 'maintenance') statusStr = 'Maintenance';
          else if (b.status === 'blocked') statusStr = 'Blocked';
          else if (b.status === 'available') statusStr = 'Available';

          let studentName: string | undefined;
          if (b.studentId) {
            const stu = allStudents.find(s => s.profile.id === b.studentId);
            if (stu) {
              studentName = stu.user?.name;
            }
          }

          return {
            id: b.id,
            bedName: `${r.number}-${b.code}`,
            status: statusStr,
            student: studentName,
            studentId: b.studentId,
            rent: r.rentPerBed || 0
          };
        });

        return {
          id: r.id,
          roomNumber: r.number,
          floor: `Floor ${r.floor || 0}`,
          building: 'Main Block', // Or fetch building info if available
          roomType: `${r.sharing} Sharing`,
          capacity: r.sharing,
          beds: mappedBeds
        };
      });

  return managerRoomsManagementSchema.parse(enhanced);
}
