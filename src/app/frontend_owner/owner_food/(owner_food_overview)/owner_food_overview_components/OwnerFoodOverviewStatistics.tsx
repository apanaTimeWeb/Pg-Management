import { OwnerFoodMenuPlannedKpi } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_components/OwnerFoodMenuPlannedKpi';
import { OwnerFoodAttendanceKpis } from '@/app/frontend_owner/owner_food/food_attendance/owner_food_attendance_components/OwnerFoodAttendanceKpis';
import { OwnerComplaintsTicketsFoodFeedbackKpi } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsFoodFeedbackKpi';

/** Route-host composition of independently owned static KPI cards. */
export function OwnerFoodOverviewStatistics() {
  return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <OwnerFoodMenuPlannedKpi />
        <OwnerFoodAttendanceKpis />
        <OwnerComplaintsTicketsFoodFeedbackKpi />
      </div>
  );
}
