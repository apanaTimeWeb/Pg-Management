import { OwnerFoodAttendanceFilters } from './OwnerFoodAttendanceFilters';
import { OwnerFoodAttendanceTable } from './OwnerFoodAttendanceTable';

/** Original mixed Meal Attendance tab composition. */
export function OwnerFoodAttendancePanel() {
  return (
    <div className="p-5 animate-in fade-in">
      <OwnerFoodAttendanceFilters />
      <OwnerFoodAttendanceTable />
    </div>
  );
}
