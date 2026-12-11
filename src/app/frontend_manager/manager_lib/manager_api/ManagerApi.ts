import { studentsApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerStudents';
import { roomsApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerRooms';
import { bedsApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerBeds';
import { propertiesApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerProperties';
import { foodApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerFood';
import { financeApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerFinance';
import { stockRequestsApi } from '@/app/frontend_staff/staff_lib/staff_api/StaffStockRequests';

import { managerEnquiriesApi } from '@/app/frontend_manager/manager_lib/manager_api/managerEnquiries';
import { managerCheckinApi } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_api/managerCheckin';
import { mealsApi } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/manager_dashboard_overview_api/ManagerMeals';
import { managerOperationsApi } from '@/app/frontend_manager/manager_lib/manager_api/managerOperations';
import { managerDashboardApi } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/manager_dashboard_overview_api/managerDashboard';
import { authApi } from '@/app/frontend_manager/manager_auth/manager_auth_api/ManagerAuth';
export const api = {
  ...authApi,
  managerDashboard: managerDashboardApi,
  managerOperations: managerOperationsApi,
  managerEnquiries: managerEnquiriesApi,  // alias used by hooks
  meals: mealsApi,
  managerMeals: mealsApi,                 // alias used by some hooks
  checkin: managerCheckinApi,
  enquiries: managerEnquiriesApi,
  students: studentsApi,
  rooms: roomsApi,
  beds: bedsApi,
  properties: propertiesApi,
  food: foodApi,
  finance: financeApi,
  stockRequests: stockRequestsApi,
};