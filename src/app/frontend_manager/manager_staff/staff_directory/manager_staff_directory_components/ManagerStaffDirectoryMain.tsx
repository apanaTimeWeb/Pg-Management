// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { 
  Users, Search, Filter, ShieldAlert, UserCheck, UserX, 
  Clock, CalendarClock, Briefcase, MapPin, ClipboardList, 
  MessageSquarePlus, CheckCircle2, AlertTriangle, Phone, 
  MoreVertical, CalendarDays, Lock, Wrench, Sparkles, ChefHat
} from 'lucide-react';
import type { Staff, StaffRole, AttendanceStatus, StaffTab } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_types/ManagerStaffDirectoryViewTypes';
import { useManagerStaffDirectory } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_hooks/useManagerStaffDirectory';
import ManagerStaffDirectoryHeader from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryHeader';
import ManagerStaffDirectoryRoster from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryRoster';
import ManagerStaffDirectoryProfileHeader from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryProfileHeader';
import ManagerStaffDirectoryTabs from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryTabs';
import ManagerStaffDirectoryOverview from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryOverview';
import ManagerStaffDirectoryDuties from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryDuties';
import ManagerStaffDirectoryTasks from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryTasks';

export default function ManagerStaffDirectoryMain() {
  const { loading, staff, attendance, markAttendance } = useManagerStaffDirectory();
  
  // Transform the hook data into UI structure
  const uiStaff: Staff[] = staff.map(s => {
    const todayStr = new Date().toISOString().split('T')[0];
    const todayAtt = attendance.find(a => a.staffId === s.id && a.date === todayStr);
    
    return {
      id: s.id,
      name: s.name,
      role: (s.role === 'Housekeeping' ? 'Cleaner' : s.role === 'Security' ? 'Guard' : s.role === 'Kitchen' ? 'Cook' : 'Maintenance') as StaffRole,
      mobile: s.phone,
      assignedArea: 'Property Area', // Default area
      attendance: (todayAtt?.status || 'Not Marked') as AttendanceStatus,
      shift: s.shift,
      status: s.status
    };
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'duties' | 'tasks'>('overview');

  React.useEffect(() => {
    if (uiStaff.length > 0 && !selectedStaff) {
      setSelectedStaff(uiStaff[0]);
    }
  }, [uiStaff, selectedStaff]);

  const getRoleIcon = (role: StaffRole) => {
    switch (role) {
      case 'Cleaner': return <Sparkles className="w-4 h-4 text-teal-600" />;
      case 'Cook': return <ChefHat className="w-4 h-4 text-orange-600" />;
      case 'Maintenance': return <Wrench className="w-4 h-4 text-gray-600" />;
      case 'Guard': return <ShieldAlert className="w-4 h-4 text-indigo-600" />;
    }
  };

  const getAttendanceBadge = (status: AttendanceStatus) => {
    switch (status) {
      case 'Present': return <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-[10px] font-black uppercase">Present</span>;
      case 'Absent': return <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-[10px] font-black uppercase">Absent</span>;
      case 'On Leave': return <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-[10px] font-black uppercase">On Leave</span>;
      case 'Not Marked': return <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-black uppercase">Not Marked</span>;
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
<ManagerStaffDirectoryHeader />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        
        {/* Left Side: Staff List */}
<ManagerStaffDirectoryRoster {...{ loading, uiStaff, searchTerm, setSearchTerm, selectedStaff, setSelectedStaff, getRoleIcon, getAttendanceBadge }} />

        {/* Right Side: Details & Management */}
        <div className="lg:col-span-2 bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col min-h-0 overflow-hidden">
          {!selectedStaff ? (
            <div className="flex-1 flex items-center justify-center p-8 text-center text-secondary">
              Select a staff member to view details
            </div>
          ) : (
            <>
              {/* Top Profile Header */}
<ManagerStaffDirectoryProfileHeader {...{ selectedStaff, getRoleIcon, markAttendance }} />

          {/* Navigation Tabs */}
<ManagerStaffDirectoryTabs {...{ activeTab, setActiveTab }} />

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
<ManagerStaffDirectoryOverview selectedStaff={selectedStaff} />
            )}

            {/* DUTIES TAB */}
            {activeTab === 'duties' && (
<ManagerStaffDirectoryDuties selectedStaff={selectedStaff} />
            )}

            {/* TASKS TAB */}
            {activeTab === 'tasks' && (
<ManagerStaffDirectoryTasks />
            )}

          </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}