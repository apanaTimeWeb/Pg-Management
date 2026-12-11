'use client';

import React, { useState } from 'react';
import { 
  Wrench, Search, Filter, AlertTriangle, MessageSquareWarning, 
  CheckCircle2, Clock, UserCog, IndianRupee, FileText, ChevronRight,
  User
} from 'lucide-react';

import { useManagerMaintenanceRepairs, type TaskStatus, type MaintenanceTask } from '@/app/frontend_manager/manager_maintenance/maintenance_repairs/manager_maintenance_repairs_hooks/useManagerMaintenanceRepairs';
import ManagerMaintenanceRepairsList from '@/app/frontend_manager/manager_maintenance/maintenance_repairs/manager_maintenance_repairs_components/ManagerMaintenanceRepairsList';
import ManagerMaintenanceRepairsDetails from '@/app/frontend_manager/manager_maintenance/maintenance_repairs/manager_maintenance_repairs_components/ManagerMaintenanceRepairsDetails';

export default function ManagerMaintenanceRepairsMain() {
  const { loading, tasks, updateTaskStatus, recordTaskCost, assignTask } = useManagerMaintenanceRepairs();
  
  const [selectedTask, setSelectedTask] = useState<MaintenanceTask | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | TaskStatus>('All');

  React.useEffect(() => {
    if (tasks.length > 0 && !selectedTask) {
      setSelectedTask(tasks[0] ?? null);
    }
  }, [tasks, selectedTask]);

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.issue.toLowerCase().includes(searchTerm.toLowerCase()) || t.room.includes(searchTerm);
    const matchesStatus = filterStatus === 'All' || t.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'Pending': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Assigned': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'In Progress': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const handleUpdateStatus = (newStatus: TaskStatus) => {
    if (selectedTask) {
      updateTaskStatus(selectedTask.id, newStatus);
      setSelectedTask(prev => prev ? ({ ...prev, status: newStatus }) : null);
    }
  };

  const handleRecordCost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask) return;
    const form = e.target as HTMLFormElement;
    const vendor = (form.elements.namedItem('vendor') as HTMLInputElement).value;
    const parts = (form.elements.namedItem('parts') as HTMLInputElement).value;
    const cost = parseInt((form.elements.namedItem('cost') as HTMLInputElement).value) || 0;
    
    recordTaskCost(selectedTask.id, vendor, parts, cost);
    setSelectedTask(prev => prev ? ({ ...prev, vendor, partsUsed: parts, cost, status: 'Completed' }) : null);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <Wrench className="w-6 h-6"/>
            </div>
            Maintenance & Repairs
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Manage maintenance tasks linked to student complaints.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        
<ManagerMaintenanceRepairsList {...{ loading, tasks, filteredTasks, selectedTask, filterStatus, setFilterStatus, searchTerm, setSearchTerm, setSelectedTask, getStatusColor }} />
<ManagerMaintenanceRepairsDetails {...{ selectedTask, getStatusColor, handleUpdateStatus, handleRecordCost }} />
    </div>
    </div>
  );
}
