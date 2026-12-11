'use client';
import React, { useState } from 'react';
import { 
  MessageSquareWarning, Search, Filter, AlertCircle, CheckCircle2, 
  Clock, Image as ImageIcon, Send, User, MapPin, Briefcase, 
  ChevronRight, Wrench, XCircle, RotateCcw, Zap, Droplets, 
  Wifi, ShieldAlert, Coffee, Armchair
} from 'lucide-react';
import type { Complaint, ComplaintStatus, ComplaintCategory, Priority } from '@/app/frontend_manager/manager_complaints/complaints_cases/manager_complaints_cases_types/ManagerComplaintsCasesViewTypes';

interface Props { filteredComplaints: Complaint[]; selectedComplaint: Complaint | null; filterStatus: 'All' | ComplaintStatus; setFilterStatus: (status: 'All' | ComplaintStatus) => void; searchTerm: string; setSearchTerm: (value: string) => void; setSelectedComplaint: (item: Complaint) => void; getStatusColor: (status: ComplaintStatus) => string | undefined; getCategoryIcon: (category: ComplaintCategory) => React.ReactNode; }
export default function ManagerComplaintsCasesList({ filteredComplaints, selectedComplaint, filterStatus, setFilterStatus, searchTerm, setSearchTerm, setSelectedComplaint, getStatusColor, getCategoryIcon }: Props) {
return (
        <div className="lg:col-span-1 bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col min-h-0">
          
          <div className="p-4 border-b border-border/50 bg-page/30 shrink-0 space-y-3">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
              {['All', 'New', 'Reviewed', 'Assigned', 'In Progress', 'Resolved', 'Closed'].map(status => (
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
                aria-label="Search complaint" placeholder="Search complaint..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredComplaints.map(comp => (
              <div 
                key={comp.id}
                onClick={() => setSelectedComplaint(comp)}
                className={`p-3 rounded-xl cursor-pointer transition-all ${
                  selectedComplaint?.id === comp.id 
                    ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                    : 'bg-transparent border border-transparent hover:bg-page/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {getCategoryIcon(comp.category)}
                      <span className="text-xs font-bold text-secondary">{comp.category}</span>
                      {comp.priority === 'High' && <AlertCircle className="w-3.5 h-3.5 text-red-500 ml-auto" />}
                    </div>
                    <h4 className="font-bold text-primary truncate">{comp.title}</h4>
                    <p className="text-[11px] text-secondary mt-0.5 truncate">{comp.student} • Rm {comp.room}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${getStatusColor(comp.status)}`}>
                    {comp.status}
                  </span>
                  <span className="text-[10px] font-medium text-secondary">{comp.dateCreated?.split(',')[0] || ''}</span>
                </div>
              </div>
            ))}
            
            {filteredComplaints.length === 0 && (
              <div className="text-center p-8 text-secondary text-sm">No complaints found.</div>
            )}
          </div>
        </div>
);
}
