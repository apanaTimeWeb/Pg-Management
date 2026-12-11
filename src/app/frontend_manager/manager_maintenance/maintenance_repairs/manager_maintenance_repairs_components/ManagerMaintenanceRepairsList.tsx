'use client';
import React, { useState } from 'react';
import { 
  Wrench, Search, Filter, AlertTriangle, MessageSquareWarning, 
  CheckCircle2, Clock, UserCog, IndianRupee, FileText, ChevronRight,
  User
} from 'lucide-react';
import type { TaskStatus, MaintenanceTask } from '@/app/frontend_manager/manager_maintenance/maintenance_repairs/manager_maintenance_repairs_hooks/useManagerMaintenanceRepairs';

interface Props { loading: boolean; tasks: MaintenanceTask[]; filteredTasks: MaintenanceTask[]; selectedTask: MaintenanceTask | null; filterStatus: 'All' | TaskStatus; setFilterStatus: (value: 'All' | TaskStatus) => void; searchTerm: string; setSearchTerm: (value: string) => void; setSelectedTask: (task: MaintenanceTask) => void; getStatusColor: (status: TaskStatus) => string | undefined; }
export default function ManagerMaintenanceRepairsList({ loading, tasks, filteredTasks, selectedTask, filterStatus, setFilterStatus, searchTerm, setSearchTerm, setSelectedTask, getStatusColor }: Props) {
return (
        <div className="lg:col-span-1 bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col min-h-0">
          
          <div className="p-4 border-b border-border/50 bg-page/30 shrink-0 space-y-3">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar">
              {['All', 'Pending', 'In Progress', 'Completed'].map(status => (
                <button 
                  key={status} aria-pressed={filterStatus === status}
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
              <input 
                type="text" 
                aria-label="Search by room or issue" placeholder="Search by room or issue..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {loading || tasks.length === 0 ? (
              <div className="flex justify-center p-4">
                {loading ? <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div> : <div className="text-secondary text-sm">No tasks found</div>}
              </div>
            ) : (
              filteredTasks.map(task => (
                <div 
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    selectedTask?.id === task.id 
                      ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                      : 'bg-transparent border border-transparent hover:bg-page/50'
                  }`}
                >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-secondary bg-page px-2 py-0.5 rounded border border-border">Rm {task.room}</span>
                      {task.isEmergency && <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
                    </div>
                    <h4 className="font-bold text-primary mt-1 truncate">{task.issue}</h4>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                  <span className="text-[10px] font-medium text-secondary">{task.dateCreated}</span>
                </div>
              </div>
            ))
            )}
          </div>
        </div>
);
}
