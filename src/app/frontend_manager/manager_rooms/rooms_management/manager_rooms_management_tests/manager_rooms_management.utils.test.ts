import { describe, expect, it } from 'vitest';
import { applyBedAction, filterRooms, transferStudent } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_utils/ManagerRoomsManagementUtils';
import { managerRoomsManagementFixture as rooms } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_mocks/manager_rooms_management_fixtures/manager_rooms_management.fixtures';
const room = rooms[0]!;
const occupied = { room, bed: room.beds[0]! };
const available = { room, bed: room.beds[1]! };
describe('existing room/bed preview workflow', () => {
  it('searches occupants and floor without changing the source', () => {
    expect(filterRooms(rooms, 'test student', 'All', 'rooms').map(r => r.id)).toEqual(['room-test-1']);
    expect(filterRooms(rooms, '', 'Floor 2', 'rooms')).toEqual([rooms[1]]);
    expect(filterRooms(rooms, '', 'All', 'rooms', 'room-test-2')).toEqual([rooms[1]]);
  });
  it('filters available and maintenance beds', () => {
    expect(filterRooms(rooms, '', 'All', 'available').flatMap(r => r.beds.map(b => b.id))).toEqual(['bed-test-2', 'bed-test-4']);
    expect(filterRooms(rooms, '', 'All', 'maintenance').flatMap(r => r.beds.map(b => b.id))).toEqual(['bed-test-3']);
  });
  it('marks a bed for maintenance without mutating fixture', () => {
    expect(applyBedAction(rooms, available, 'maintenance')[0]?.beds[1]?.status).toBe('Maintenance');
    expect(room.beds[1]?.status).toBe('Available');
  });
  it('moves an occupant to an available bed and clears source assignment', () => {
    const next = transferStudent(rooms, occupied, 'bed-test-4');
    expect(next[0]?.beds[0]).toMatchObject({ status: 'Available', student: undefined, studentId: undefined });
    expect(next[1]?.beds[0]).toMatchObject({ status: 'Occupied', studentId: 'student-test-1' });
    expect(room.beds[0]?.status).toBe('Occupied');
  });
  it('rejects same, missing, or unavailable targets', () => {
    for (const target of ['bed-test-1', 'bed-test-3', 'missing']) expect(transferStudent(rooms, occupied, target)).toBe(rooms);
  });
});
