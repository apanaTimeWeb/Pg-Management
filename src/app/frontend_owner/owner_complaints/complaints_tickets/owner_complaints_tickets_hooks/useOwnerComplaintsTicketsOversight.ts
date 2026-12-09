'use client';

import { useState, useEffect } from 'react';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { CATEGORY_LABELS } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_constants/OwnerComplaintsTicketsOversightConstants';
import type { OwnerComplaintsTicketsOversightRecord, OwnerComplaintsTicketsOversightStudent, OwnerComplaintsTicketsOversightNextStatus } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';

/** Existing local Oversight orchestration; storage and status semantics unchanged. */
export function useOwnerComplaintsTicketsOversight() {
  // Retain existing session read, including legacy migration side effects.
  if (typeof window !== 'undefined') getSession();
  const { selectedPropertyId } = useOwnerPropertyContext();

  const [complaints, setComplaints] = useState<OwnerComplaintsTicketsOversightRecord[]>([]);
  const [users, setUsers] = useState<OwnerComplaintsTicketsOversightStudent[]>([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState<OwnerComplaintsTicketsOversightRecord | null>(null);

  const load = () => {
    setLoading(true);
    const all: OwnerComplaintsTicketsOversightRecord[] = JSON.parse(localStorage.getItem('spg_complaints') || '[]');
    const allUsers: OwnerComplaintsTicketsOversightStudent[] = JSON.parse(localStorage.getItem('spg_users') || '[]');
    const filtered = selectedPropertyId === 'all'
      ? all.filter(c => !c.isDeleted)
      : all.filter(c => c.propertyId === selectedPropertyId && !c.isDeleted);
    setComplaints(filtered);
    setUsers(allUsers);
    setLoading(false);
  };

  // Re-read existing store on host property selection changes.
  useEffect(() => { load(); }, [selectedPropertyId]);

  const updateStatus = (id: string, newStatus: OwnerComplaintsTicketsOversightNextStatus) => {
    const all: OwnerComplaintsTicketsOversightRecord[] = JSON.parse(localStorage.getItem('spg_complaints') || '[]');
    const updated = all.map(c => c.id === id ? { ...c, status: newStatus, updatedAt: new Date().toISOString() } : c);
    localStorage.setItem('spg_complaints', JSON.stringify(updated));
    load();
    if (selectedComplaint?.id === id) setSelectedComplaint({ ...selectedComplaint, status: newStatus });
  };

  const getStudentName = (studentId: string) => users.find(u => u.id === studentId)?.name || 'Unknown';

  const filtered = complaints.filter(c => {
    const statusOk = filterStatus === 'all' || c.status === filterStatus;
    const priorityOk = filterPriority === 'all' || c.priority === filterPriority;
    return statusOk && priorityOk;
  });

  const total = complaints.length;
  const resolved = complaints.filter(c => c.status === 'resolved').length;
  const pending = complaints.filter(c => c.status === 'open').length;
  const inProgress = complaints.filter(c => c.status === 'in_progress').length;
  const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

  // Category analysis
  const categories = ['maintenance', 'utilities', 'food', 'security', 'cleanliness', 'other'];
  const categoryData = categories.map(cat => ({
    name: CATEGORY_LABELS[cat] || cat,
    count: complaints.filter(c => c.category === cat).length
  })).filter(d => d.count > 0);
  return { filtered, filterStatus, setFilterStatus, filterPriority, setFilterPriority, loading,
    selectedComplaint, setSelectedComplaint, load, updateStatus, getStudentName,
    metrics: { total, resolved, pending, inProgress, resolutionRate }, categoryData };
}
