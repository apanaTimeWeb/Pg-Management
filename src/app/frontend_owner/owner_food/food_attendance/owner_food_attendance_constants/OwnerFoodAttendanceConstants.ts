import type { OwnerFoodAttendanceRecord, OwnerFoodAttendanceMeal } from '../owner_food_attendance_types/OwnerFoodAttendanceTypes';

/** Original mixed Meal Attendance sample, not live records. */
export const OWNER_FOOD_ATTENDANCE_RECORDS: readonly OwnerFoodAttendanceRecord[] = [
  { id: '101A', room: '101', student: 'Aman Singh', breakfast: 'Eaten', lunch: 'Eaten', dinner: 'Pending', optOut: false },
  { id: '101B', room: '101', student: 'Rahul Sharma', breakfast: 'Opt-Out', lunch: 'Opt-Out', dinner: 'Opt-Out', optOut: true },
  { id: '102A', room: '102', student: 'Vikram Patel', breakfast: 'Eaten', lunch: 'Pending', dinner: 'Pending', optOut: false },
  { id: '103A', room: '103', student: 'Amit Verma', breakfast: 'Missed', lunch: 'Eaten', dinner: 'Pending', optOut: false },
];

export const OWNER_FOOD_ATTENDANCE_MEALS: readonly OwnerFoodAttendanceMeal[] = ['breakfast', 'lunch', 'dinner'];
