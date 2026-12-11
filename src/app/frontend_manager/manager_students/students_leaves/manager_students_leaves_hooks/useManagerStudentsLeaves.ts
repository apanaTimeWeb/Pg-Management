import { useState, useEffect, useCallback } from 'react';

import type { LeaveRequest, LeaveStatus } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_types/ManagerStudentsLeavesTypes';
import { INITIAL_LEAVES } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_mocks/manager_students_leaves_fixtures/manager_students_leaves.fixtures';
export function useManagerStudentsLeaves(selectedPropertyId: string | null, ctxLoading: boolean, managerId: string = 'manager-1') {
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = useCallback(() => {
    if (ctxLoading) return;
    if (!selectedPropertyId) {
      setLeaves([]);
      setLoading(false);
      return;
    }
    
    setLoading(true);
    
    // In a real application, you would fetch from DB:
    // const fetched = db.getAll('spg_leaves').filter(...)
    // For now we use the mock array and pretend it came from DB
    
    setTimeout(() => {
      setLeaves(INITIAL_LEAVES);
      setLoading(false);
    }, 500); // simulate API delay
    
  }, [ctxLoading, selectedPropertyId]);

  useEffect(() => {
    fetchLeaves();
  }, [fetchLeaves]);

  const updateLeaveStatus = (id: string, newStatus: LeaveStatus, reason?: string) => {
    setLeaves(prev => prev.map(l => {
      if (l.id === id) {
        return { 
          ...l, 
          status: newStatus,
          auditNote: reason ? `Updated to ${newStatus}: ${reason}` : undefined
        };
      }
      return l;
    }));
  };

  return { leaves, loading, updateLeaveStatus };
}
