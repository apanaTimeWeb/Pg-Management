'use client';
import React, { useState } from 'react';
import { 
  Users, Search, Plus, CheckCircle2, UserPlus, LogIn, LogOut, 
  X, MapPin, Phone, User, Clock, ShieldAlert, ArrowRight, FileText 
} from 'lucide-react';
import type { Visitor, VisitorStatus } from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_hooks/useManagerVisitorsRegister';

interface Props { loading: boolean; visitors: Visitor[]; filteredVisitors: Visitor[]; selectedVisitor: Visitor | null; filterStatus: 'All' | VisitorStatus; setFilterStatus: (value: 'All' | VisitorStatus) => void; searchTerm: string; setSearchTerm: (value: string) => void; setSelectedVisitor: (value: Visitor) => void; getStatusColor: (value: VisitorStatus) => string | undefined; }
export default function ManagerVisitorsRegisterList({ loading, visitors, filteredVisitors, selectedVisitor, filterStatus, setFilterStatus, searchTerm, setSearchTerm, setSelectedVisitor, getStatusColor }: Props) {
  return (
            <div className="lg:w-1/3 border-r border-border/50 flex flex-col min-h-0">
              <div className="p-4 border-b border-border/50 bg-page/10 shrink-0 space-y-3">
                <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                  {['All', 'Request', 'Approved', 'Inside', 'Exit'].map(status => (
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
                    aria-label="Search visitor or student" placeholder="Search visitor or student..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {loading || visitors.length === 0 ? (
                  <div className="flex justify-center p-4">
                    {loading ? <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div> : <div className="text-secondary text-sm">No visitors found</div>}
                  </div>
                ) : (
                  filteredVisitors.map(v => (
                    <div 
                      key={v.id}
                      onClick={() => setSelectedVisitor(v)}
                      className={`p-3 rounded-xl cursor-pointer transition-all ${
                        selectedVisitor?.id === v.id 
                          ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                          : 'bg-transparent border border-transparent hover:bg-page/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-primary truncate">{v.visitorName}</h4>
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${getStatusColor(v.status)}`}>
                          {v.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-secondary truncate">To meet: {v.student} (Rm {v.room})</p>
                      <p className="text-[10px] text-secondary mt-1 flex items-center gap-1"><Clock className="w-3 h-3"/> {v.expectedTime}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
  );
}
