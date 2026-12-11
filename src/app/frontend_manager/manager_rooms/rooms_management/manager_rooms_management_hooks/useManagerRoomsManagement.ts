'use client';
import { useState, useEffect, useCallback } from 'react';
import type { RoomData } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
import { listManagerRoomsManagement } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_api/ManagerRoomsManagementApi';
/** Read the selected property's rooms and retain local preview edits until reload. */
export function useManagerRoomsManagement(selectedPropertyId: string, ctxLoading: boolean) {
  const [rooms, setRooms] = useState<RoomData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFloor, setFilterFloor] = useState('All');
  const [loadedProperty, setLoadedProperty] = useState('');
  const loadData = useCallback(() => {
    if (ctxLoading) return;
    setError(false); setLoading(true);
    try { setRooms(selectedPropertyId ? listManagerRoomsManagement(selectedPropertyId) : []); }
    catch { setRooms([]); setError(true); }
    finally { setLoadedProperty(selectedPropertyId); setLoading(false); }
  }, [ctxLoading, selectedPropertyId]);
  useEffect(() => { loadData(); }, [loadData]);
  return { rooms, setRooms, loading: loading || ctxLoading || loadedProperty !== selectedPropertyId, error, searchTerm, setSearchTerm, filterFloor, setFilterFloor, loadData };
}
