'use client';
import { useState, useEffect } from 'react';
import type { Dispatch, SetStateAction, FormEvent } from 'react';
import { toast } from 'sonner';
import type { BedAction, RoomData, SelectedBed } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
import { applyBedAction, transferStudent } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_utils/ManagerRoomsManagementUtils';
/** Preserve existing local bed actions without asserting persistent allocation or audit writes. */
export function useManagerRoomsManagementActions(rooms: RoomData[], setRooms: Dispatch<SetStateAction<RoomData[]>>, propertyId: string) {
  const [selectedBed, setSelectedBed] = useState<SelectedBed | null>(null);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [targetBedId, setTargetBedId] = useState('');
  const [transferReason, setTransferReason] = useState('');
  useEffect(() => { setSelectedBed(null); setTransferModalOpen(false); setTargetBedId(''); setTransferReason(''); }, [propertyId]);
  const handleBedAction = (action: BedAction) => {
    if (!selectedBed) return;
    if (action === 'transfer') { setTargetBedId(''); setTransferReason(''); setTransferModalOpen(true); return; }
    setRooms(previous => applyBedAction(previous, selectedBed, action)); setSelectedBed(null);
  };
  const handleTransferConfirm = (event: FormEvent) => {
    event.preventDefault();
    if (!selectedBed || !targetBedId || !transferReason.trim()) return;
    const next = transferStudent(rooms, selectedBed, targetBedId);
    if (next === rooms) { toast.error('Select a currently available bed.', { id: 'manager-rooms-transfer-invalid' }); return; }
    setRooms(next); setTransferModalOpen(false); setSelectedBed(null); setTargetBedId(''); setTransferReason('');
    toast.info('Transfer preview updated. No permanent transfer or audit record was saved.', { id: 'manager-rooms-transfer-preview' });
  };
  const allAvailableBeds = rooms.flatMap(room => room.beds.filter(bed => bed.status === 'Available').map(bed => ({ room: room.roomNumber, bed })));
  return { selectedBed, setSelectedBed, transferModalOpen, setTransferModalOpen, targetBedId, setTargetBedId, transferReason, setTransferReason, handleBedAction, handleTransferConfirm, allAvailableBeds };
}
