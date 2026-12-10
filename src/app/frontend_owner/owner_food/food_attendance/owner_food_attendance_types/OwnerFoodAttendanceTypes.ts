export type OwnerFoodAttendanceMeal = 'breakfast' | 'lunch' | 'dinner';
export type OwnerFoodAttendanceStatus = 'Eaten' | 'Missed' | 'Opt-Out' | 'Pending';

export interface OwnerFoodAttendanceRecord extends Record<OwnerFoodAttendanceMeal, OwnerFoodAttendanceStatus> {
  id: string;
  room: string;
  student: string;
  optOut: boolean;
}
