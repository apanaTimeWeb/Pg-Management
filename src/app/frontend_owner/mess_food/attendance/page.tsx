import { redirect } from 'next/navigation';
import { OWNER_FOOD_ATTENDANCE_ROUTES } from '@/app/frontend_owner/owner_food/food_attendance/owner_food_attendance_url_config';
import { ownerFoodAttendanceRedirect, type OwnerFoodAttendanceRouteQuery } from '@/app/frontend_owner/owner_food/food_attendance/owner_food_attendance_utilities/OwnerFoodAttendanceRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerFoodAttendanceRouteQuery> }) {
  redirect(ownerFoodAttendanceRedirect(OWNER_FOOD_ATTENDANCE_ROUTES.page, await searchParams));
}
