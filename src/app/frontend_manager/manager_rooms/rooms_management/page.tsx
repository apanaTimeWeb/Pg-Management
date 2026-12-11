import ManagerRoomsManagementMain from '@/app/frontend_manager/manager_rooms/rooms_management/components/ManagerRoomsManagementMain';
import { MANAGER_ROOMS_MANAGEMENT_VIEWS } from '@/app/frontend_manager/manager_rooms/rooms_management/constants/manager_rooms_management.constants';
export default async function ManagerRoomsManagementPage({ searchParams }: { searchParams: Promise<{ view?: string; roomId?: string }> }) {
  const { view, roomId } = await searchParams;
  const currentView = MANAGER_ROOMS_MANAGEMENT_VIEWS.find(item => item.value === view)?.value ?? 'rooms';
  return <ManagerRoomsManagementMain view={currentView} roomId={typeof roomId === 'string' ? roomId : undefined} />;
}
