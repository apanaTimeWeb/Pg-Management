import type { RoomsView } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
export const MANAGER_ROOMS_MANAGEMENT_VIEWS: ReadonlyArray<{ value: RoomsView; label: string }> = [
  { value: 'rooms', label: 'Rooms' }, { value: 'beds', label: 'Beds' }, { value: 'occupancy', label: 'Occupancy' }, { value: 'available', label: 'Available Beds' }, { value: 'maintenance', label: 'Maintenance Beds' },
];
