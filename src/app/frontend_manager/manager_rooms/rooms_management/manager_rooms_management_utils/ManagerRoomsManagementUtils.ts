import type { BedStatus, RoomData, RoomsView, SelectedBed, BedAction } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';

export const getStatusColor = (status: BedStatus) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-700 border-green-200';
      case 'Reserved': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Occupied': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Maintenance': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Blocked': return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

/** Filters the current room snapshot without resetting local changes. */
export function filterRooms(rooms: RoomData[], search: string, floor: string, view: RoomsView, roomId?: string): RoomData[] {
  const query = search.toLowerCase();
  return rooms.filter(room => (!roomId || room.id === roomId) && (floor === 'All' || room.floor === floor) && (room.roomNumber.toLowerCase().includes(query) || room.floor.toLowerCase().includes(query) || room.beds.some(bed => bed.student?.toLowerCase().includes(query)))).map(room => view === 'available' || view === 'maintenance' ? { ...room, beds: room.beds.filter(bed => bed.status === (view === 'available' ? 'Available' : 'Maintenance')) } : room).filter(room => view !== 'available' && view !== 'maintenance' || room.beds.length > 0);
}
/** Existing status transitions, scoped to the local preview. */
export function applyBedAction(rooms: RoomData[], selected: SelectedBed, action: Exclude<BedAction, 'transfer'>): RoomData[] {
  const status: BedStatus = action === 'maintenance' ? 'Maintenance' : action === 'blocked' ? 'Blocked' : 'Available';
  return rooms.map(room => room.id !== selected.room.id ? room : { ...room, beds: room.beds.map(bed => bed.id !== selected.bed.id ? bed : { ...bed, status, student: undefined, studentId: undefined }) });
}
/** Transfers an occupant in memory only, rejecting unavailable or stale targets. */
export function transferStudent(rooms: RoomData[], selected: SelectedBed, targetBedId: string): RoomData[] {
  const source = rooms.find(room => room.id === selected.room.id)?.beds.find(bed => bed.id === selected.bed.id);
  const target = rooms.flatMap(room => room.beds).find(bed => bed.id === targetBedId);
  if (!source || source.status !== 'Occupied' || !target || target.status !== 'Available' || source.id === target.id) return rooms;
  return rooms.map(room => ({ ...room, beds: room.beds.map(bed => bed.id === source.id ? { ...bed, status: 'Available', student: undefined, studentId: undefined } : bed.id === target.id ? { ...bed, status: 'Occupied', student: source.student, studentId: source.studentId } : bed) }));
}
