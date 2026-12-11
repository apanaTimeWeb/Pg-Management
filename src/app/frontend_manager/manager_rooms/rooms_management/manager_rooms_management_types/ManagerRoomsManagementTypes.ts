/** Local room/bed view model from the existing manager room hook. */
export type BedStatus = 'Available' | 'Reserved' | 'Occupied' | 'Maintenance' | 'Blocked';

export interface BedData {
  id: string;
  bedName: string;
  status: BedStatus;
  student?: string;
  studentId?: string;
  rent: number;
}

export interface RoomData {
  id: string;
  roomNumber: string;
  floor: string;
  building: string;
  roomType: string;
  capacity: number;
  beds: BedData[];
}


export interface SelectedBed { room: RoomData; bed: BedData }
export interface AvailableBed { room: string; bed: BedData }
export type RoomsView = 'rooms' | 'beds' | 'occupancy' | 'available' | 'maintenance';
export type BedAction = 'available' | 'maintenance' | 'blocked' | 'release' | 'transfer';
/** Legacy summary shape used by the retained alternative cards. */
export interface ManagerRoomData { id: string; number: string; floor: number; sharing: number; rentPerBed: number; status: 'available' | 'full' | 'maintenance'; bedsCount: number; vacantCount: number }
