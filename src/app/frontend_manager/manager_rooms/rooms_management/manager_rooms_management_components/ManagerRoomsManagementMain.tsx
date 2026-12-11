'use client';
import { Bed } from 'lucide-react';
import Link from 'next/link';
import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import type { RoomsView } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
import { MANAGER_ROOMS_MANAGEMENT_ROUTES } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_url_config';
import { useManagerRoomsManagement } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_hooks/useManagerRoomsManagement';
import { useManagerRoomsManagementActions } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_hooks/useManagerRoomsManagementActions';
import { filterRooms } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_utils/ManagerRoomsManagementUtils';
import { ManagerRoomsManagementMetrics } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_components/ManagerRoomsManagementMetrics';
import { ManagerRoomsManagementGrid } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_components/ManagerRoomsManagementGrid';
import { ManagerRoomsManagementToolbar } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_components/ManagerRoomsManagementToolbar';
import { ManagerRoomsManagementBedActions } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_components/manager_rooms_management_modals/ManagerRoomsManagementBedActions';
import { ManagerRoomsManagementTransferModal } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_components/manager_rooms_management_modals/ManagerRoomsManagementTransferModal';
export default function ManagerRoomsManagementMain({ view, roomId }: { view: RoomsView; roomId?: string }) {
  const { selectedPropertyId, loading: ctxLoading } = useManagerPropertyContext();
  const data = useManagerRoomsManagement(selectedPropertyId, ctxLoading);
  const action = useManagerRoomsManagementActions(data.rooms, data.setRooms, selectedPropertyId);
  if (data.loading) return <div role="status" className="p-8 min-h-64 motion-safe:animate-pulse bg-card text-text-secondary">Loading rooms…</div>;
  if (!selectedPropertyId) return <div className="p-8 text-text-secondary">Select an assigned property to view rooms.</div>;
  if (data.error) return <div role="alert" className="p-8 text-text-secondary">Unable to load rooms. <button className="underline" onClick={data.loadData}>Retry</button></div>;
  const floors = ['All', ...Array.from(new Set(data.rooms.map(room => room.floor))).sort()];
  const visibleRooms = filterRooms(data.rooms, data.searchTerm, data.filterFloor, view, roomId);
  return (
    <div className="p-4 md:p-8 space-y-6 w-full flex flex-col">

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <Bed className="w-6 h-6"/>
            </div>
            Rooms & Beds Management
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Room occupancy and bed allocation preview.</p>
        </div>
      </div>


      <p className="text-sm text-text-secondary">Bed status and transfer changes on this screen are local previews, not saved transactions.</p>
      {roomId && <Link href={MANAGER_ROOMS_MANAGEMENT_ROUTES.page} className="text-sm underline">Show all rooms</Link>}
      <ManagerRoomsManagementMetrics rooms={data.rooms} />
      <div className="bg-card border border-border rounded-2xl flex flex-col overflow-hidden">
        <ManagerRoomsManagementToolbar floors={floors} filterFloor={data.filterFloor} setFilterFloor={data.setFilterFloor} searchTerm={data.searchTerm} setSearchTerm={data.setSearchTerm} />
        <ManagerRoomsManagementGrid rooms={visibleRooms} allRooms={data.rooms} setSelectedBed={action.setSelectedBed} />
      </div>
      <ManagerRoomsManagementBedActions selectedBed={action.selectedBed} transferModalOpen={action.transferModalOpen} setSelectedBed={action.setSelectedBed} handleBedAction={action.handleBedAction} />
      <ManagerRoomsManagementTransferModal transferModalOpen={action.transferModalOpen} selectedBed={action.selectedBed} setTransferModalOpen={action.setTransferModalOpen} targetBedId={action.targetBedId} setTargetBedId={action.setTargetBedId} rooms={data.rooms} allAvailableBeds={action.allAvailableBeds} transferReason={action.transferReason} setTransferReason={action.setTransferReason} handleTransferConfirm={action.handleTransferConfirm} />
    </div>
  );
}
