'use client';
// DATA FLOW: [AI_TODO: Document data flow direction for useManagerGateLogsRegister.ts]
import { useState, useEffect } from 'react';

import { useManagerUrlPagination } from '@/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination';
// [DATA HOOK] useManagerGateLogsRegister
// Responsibility: Fetches gate log entries and manages the add-log form state for the selected property.
// Data Flow: ManagerPropertyContext â†’ api.managerOperations.listGateLogs â†’ local state â†’ ManagerGateLogsPage
import { api } from '@/app/frontend_manager/manager_lib/manager_api/ManagerApi';
import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import { useManagerSession } from '@/app/frontend_manager/manager_components/manager_hooks/useManagerSession';

import type { GateLog, UseManagerGateLogsReturn } from '@/app/frontend_manager/manager_gate_logs/gate_logs_register/manager_gate_logs_register_types/ManagerGateLogsRegisterTypes';
export function useManagerGateLogsRegister(): UseManagerGateLogsReturn {
  const { selectedPropertyId, loading: ctxLoading } = useManagerPropertyContext();
  const [logs, setLogs] = useState<GateLog[]>([]);
  const { currentPage, setCurrentPage } = useManagerUrlPagination(1);
  const itemsPerPage = 10;
  const user = useManagerSession();
  const loadData = () => {
    if (!ctxLoading && selectedPropertyId) {
      setLogs(api.managerOperations.listGateLogs(selectedPropertyId) as unknown as GateLog[]);
    }
  };
  // Re-fetch gate logs when property changes or context finishes loading.
  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPropertyId, ctxLoading]);
  // Reset pagination to page 1 whenever the active property changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedPropertyId]);
  const handleAdd = (studentId: string, type: 'entry' | 'exit', isLate: boolean) => {
    if (!user || !selectedPropertyId || !studentId) return;
    api.managerOperations.addGateLog({
      propertyId: selectedPropertyId,
      studentId,
      type,
      isLate,
      managerId: user.id
    });
    loadData();
  };

  const sortedLogs = [...logs].sort((a,b) => new Date((b as any).timestamp).getTime() - new Date((a as any).timestamp).getTime());
  const totalPages = Math.ceil(sortedLogs.length / itemsPerPage);
  const paginatedData = sortedLogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  return {
    logs,
    loading: ctxLoading,
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedData,
    handleAdd,
    selectedPropertyId,
    ctxLoading
  };
}