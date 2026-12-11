'use client';

import React, { useState } from 'react';
import { 
  CalendarOff, Search, Filter, AlertTriangle, CheckCircle2, 
  XCircle, LogOut, LogIn, Clock, MapPin, Phone, User, 
  ChevronRight, ShieldAlert, FileText, Send, X
} from 'lucide-react';

import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import { useManagerStudentsLeaves } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_hooks/useManagerStudentsLeaves';
import type { LeaveStatus, LeaveRequest } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_types/ManagerStudentsLeavesTypes';
import { getStatusColor } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_utils/ManagerStudentsLeavesUtils';
import { ManagerStudentsLeavesDetails } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_components/ManagerStudentsLeavesDetails';
import { ManagerStudentsLeavesEmergencyModal } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_components/manager_students_leaves_modals/ManagerStudentsLeavesEmergencyModal';

export default function ManagerStudentsLeavesMain({ initialStatus = 'All' }: { initialStatus?: 'All' | LeaveStatus }) {
  const { selectedPropertyId, loading: ctxLoading } = useManagerPropertyContext();
  const { leaves, loading, updateLeaveStatus } = useManagerStudentsLeaves(selectedPropertyId, ctxLoading, 'manager-1');

  const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | LeaveStatus>(initialStatus);
  React.useEffect(() => { setFilterStatus(initialStatus); }, [initialStatus]);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);

  const filteredLeaves = leaves.filter(l => {
    const matchesSearch = l.student.toLowerCase().includes(searchTerm.toLowerCase()) || l.room.includes(searchTerm);
    const matchesStatus = filterStatus === 'All' || l.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = (newStatus: LeaveStatus) => {
    if (selectedLeave) {
      updateLeaveStatus(selectedLeave.id, newStatus);
      setSelectedLeave(prev => prev ? ({ ...prev, status: newStatus }) : null);
    }
  };

  const handleReject = () => {
    const reason = window.prompt("Enter reason for rejection (sent to student):");
    if (reason !== null && selectedLeave) {
      updateLeaveStatus(selectedLeave.id, 'Rejected', reason);
      setSelectedLeave(prev => prev ? ({ ...prev, status: 'Rejected' }) : null);
    }
  };

  React.useEffect(() => {
    setSelectedLeave(previous => leaves.find(leave => leave.id === previous?.id) ?? leaves[0] ?? null);
  }, [leaves]);

  const handleEmergencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmergencyModalOpen(false);
    alert('Emergency leave recorded with audit note.');
  };

  if (loading || ctxLoading) {
    return <div className="p-8 flex items-center justify-center min-h-[50vh]"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <CalendarOff className="w-6 h-6"/>
            </div>
            Leave & Outing Management
          </h1>
          <p className="text-disabled text-sm mt-1 font-medium">Review requests and track student exits/returns.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setEmergencyModalOpen(true)}
            className="flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all"
          >
            <ShieldAlert className="w-4 h-4" /> Log Emergency Leave
          </button>
        </div>
      </div>

      <div className="bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col flex-1 min-h-0 overflow-hidden">
        
        <div className="flex flex-col lg:flex-row flex-1 min-h-0 overflow-hidden">
          
          {/* Left Side: List */}
          <div className="lg:w-1/3 border-r border-border/50 flex flex-col min-h-0">
            <div className="p-4 border-b border-border/50 bg-page/10 shrink-0 space-y-3">
              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                {['All', 'Pending', 'Approved', 'Active Outing', 'Overdue Return', 'Returned', 'Rejected'].map(status => (
                  <button 
                    key={status}
                    onClick={() => setFilterStatus(status as any)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                      filterStatus === status 
                        ? 'bg-indigo-600 text-white border-indigo-600' 
                        : 'bg-card text-secondary border-border/60 hover:border-indigo-300'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
              
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
                <input aria-label="Search student or room..." 
                  type="text" 
                  placeholder="Search student or room..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredLeaves.map(l => (
                <div 
                  key={l.id}
                  onClick={() => setSelectedLeave(l)}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    selectedLeave?.id === l.id 
                      ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                      : 'bg-transparent border border-transparent hover:bg-page/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-primary truncate flex items-center gap-1">
                      {l.isEmergency && <AlertTriangle className="w-3 h-3 text-red-500" />}
                      {l.student}
                    </h4>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${getStatusColor(l.status)}`}>
                      {l.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-secondary truncate">Rm {l.room} • {l.leaveType}</p>
                  <p className="text-[10px] text-secondary mt-1 flex items-center gap-1"><Clock className="w-3 h-3"/> {l.startDate.split(',')[0]} - {l.endDate.split(',')[0]}</p>
                </div>
              ))}
              {filteredLeaves.length === 0 && (
                <div className="text-center p-8 text-secondary text-sm">No leave requests found.</div>
              )}
            </div>
          </div>

          <ManagerStudentsLeavesDetails selectedLeave={selectedLeave} handleUpdateStatus={handleUpdateStatus} handleReject={handleReject} />
        </div>
      </div>

      <ManagerStudentsLeavesEmergencyModal emergencyModalOpen={emergencyModalOpen} setEmergencyModalOpen={setEmergencyModalOpen} handleEmergencySubmit={handleEmergencySubmit} />

    </div>
  );
}
