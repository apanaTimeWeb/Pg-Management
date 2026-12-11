import type { RoomData } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
export function ManagerRoomsManagementMetrics({ rooms }: { rooms: RoomData[] }) {
  const getAvailableBedsCount = () => rooms.reduce((acc, room) => acc + room.beds.filter(bed => bed.status === 'Available').length, 0);
  const getOccupiedBedsCount = () => rooms.reduce((acc, room) => acc + room.beds.filter(bed => bed.status === 'Occupied').length, 0);
  return (

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 shrink-0">
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
          <p className="text-xs font-bold text-secondary uppercase">Total Capacity</p>
          <h3 className="text-xl font-black text-primary mt-1">{rooms.reduce((acc, r) => acc + r.capacity, 0)}</h3>
        </div>
        <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded-xl border border-purple-200 dark:border-purple-900/30 shadow-sm">
          <p className="text-xs font-bold text-purple-700 dark:text-purple-300 uppercase">Occupied</p>
          <h3 className="text-xl font-black text-purple-800 dark:text-purple-200 mt-1">{getOccupiedBedsCount()}</h3>
        </div>
        <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-xl border border-green-200 dark:border-green-900/30 shadow-sm">
          <p className="text-xs font-bold text-green-700 dark:text-green-300 uppercase">Available</p>
          <h3 className="text-xl font-black text-green-800 dark:text-green-200 mt-1">{getAvailableBedsCount()}</h3>
        </div>
        <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-xl border border-blue-200 dark:border-blue-900/30 shadow-sm">
          <p className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase">Reserved</p>
          <h3 className="text-xl font-black text-blue-800 dark:text-blue-200 mt-1">{rooms.reduce((acc, room) => acc + room.beds.filter(b => b.status === 'Reserved').length, 0)}</h3>
        </div>
        <div className="bg-orange-50 dark:bg-orange-950/20 p-4 rounded-xl border border-orange-200 dark:border-orange-900/30 shadow-sm">
          <p className="text-xs font-bold text-orange-700 dark:text-orange-300 uppercase">Maintenance</p>
          <h3 className="text-xl font-black text-orange-800 dark:text-orange-200 mt-1">{rooms.reduce((acc, room) => acc + room.beds.filter(b => b.status === 'Maintenance').length, 0)}</h3>
        </div>
      </div>
  );
}
