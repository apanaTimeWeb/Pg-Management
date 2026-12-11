'use client';

import React, { useState } from 'react';
import { 
  LogOut, LogIn, Search, CheckCircle2, FileText, Key, Bed, 
  IndianRupee, Box, UserCheck, ShieldAlert, AlertTriangle, XCircle, ArrowRight
} from 'lucide-react';

import type { TabType, ProcessStep, StudentData } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_types/ManagerStudentsCheckInProcessTypes';
import { CHECKIN_LIST, CHECKOUT_LIST } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_mocks/manager_students_check_in_fixtures/manager_students_check_in.fixtures';
import { ManagerStudentsCheckInArrivalFlow } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_components/manager_students_check_in_views/ManagerStudentsCheckInArrivalFlow';
import { ManagerStudentsCheckInDepartureFlow } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_components/manager_students_check_in_views/ManagerStudentsCheckInDepartureFlow';
export default function ManagerStudentsCheckInMain({ initialTab = 'checkin' }: { initialTab?: TabType }) {
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  
  React.useEffect(() => { setActiveTab(initialTab); }, [initialTab]);
  // Check-in State
  const [selectedIn, setSelectedIn] = useState<StudentData | null>(CHECKIN_LIST[0] ?? null);
  const [stepIn, setStepIn] = useState<ProcessStep>(1);
  const [inChecks, setInChecks] = useState<Record<number, boolean>>({});

  // Check-out State
  const [selectedOut, setSelectedOut] = useState<StudentData | null>(CHECKOUT_LIST[0] ?? null);
  const [stepOut, setStepOut] = useState<ProcessStep>(1);
  const [outChecks, setOutChecks] = useState<Record<number, boolean>>({});

  const handleNextIn = () => { if (stepIn < 5) setStepIn((s) => (s + 1) as ProcessStep); };
  const handlePrevIn = () => { if (stepIn > 1) setStepIn((s) => (s - 1) as ProcessStep); };
  
  const handleNextOut = () => { if (stepOut < 5) setStepOut((s) => (s + 1) as ProcessStep); };
  const handlePrevOut = () => { if (stepOut > 1) setStepOut((s) => (s - 1) as ProcessStep); };

  const handleCompleteCheckIn = () => {
    alert('Check-in Complete! Student is now Active.');
  };

  const handleCompleteCheckOut = () => {
    alert('Check-out Complete! Settlement forwarded to Owner. Bed is now released.');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full min-h-[calc(100dvh-4rem)] lg:h-[calc(100dvh-4rem)] flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <LogIn className="w-6 h-6"/>
            </div>
            Check-In / Check-Out Operations
          </h1>
          <p className="text-disabled text-sm mt-1 font-medium">Manage student onboarding (Check-in) and offboarding (Check-out) flows.</p>
        </div>
      </div>

      <div className="bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col flex-1 min-h-0 overflow-hidden">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 p-2 border-b border-border/50 bg-page shrink-0 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('checkin')} aria-pressed={activeTab === 'checkin'}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'checkin' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            <LogIn className="w-4 h-4" /> Check-In Flow
          </button>
          <button 
            onClick={() => setActiveTab('checkout')} aria-pressed={activeTab === 'checkout'}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'checkout' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            <LogOut className="w-4 h-4" /> Check-Out Flow
          </button>
        </div>

        {/* Tab Content Container */}
        <div className="flex flex-col lg:flex-row flex-1 min-h-0 overflow-hidden">
          
          {/* Left Side: List */}
          <div className="lg:w-1/3 border-r border-border/50 flex flex-col min-h-0">
            <div className="p-4 border-b border-border/50 bg-page/10 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
                <input 
                  type="text" 
                  placeholder={`Search ${activeTab === 'checkin' ? 'approved admissions' : 'check-out requests'}...`} 
                  className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {(activeTab === 'checkin' ? CHECKIN_LIST : CHECKOUT_LIST).map(item => (
                <div 
                  key={item.id} role="button" tabIndex={0} aria-pressed={(activeTab === 'checkin' ? selectedIn?.id : selectedOut?.id) === item.id} onKeyDown={event => { if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); event.currentTarget.click(); } }}
                  onClick={() => {
                    if(activeTab === 'checkin') { setSelectedIn(item); setStepIn(1); setInChecks({}); }
                    else { setSelectedOut(item); setStepOut(1); setOutChecks({}); }
                  }}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    (activeTab === 'checkin' ? selectedIn?.id : selectedOut?.id) === item.id 
                      ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                      : 'bg-transparent border border-transparent hover:bg-page/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-primary truncate">{item.name}</h4>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${
                      activeTab === 'checkin' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-orange-100 text-orange-700 border-orange-200'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-secondary">Rm {item.room} • Bed {item.bed}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Process Flow */}
          <div className="flex-1 flex flex-col min-h-0 bg-gray-50/30 overflow-y-auto">
            
            {(activeTab === 'checkin' ? !selectedIn : !selectedOut) && <p className="p-6 text-secondary">No student selected.</p>}
            {activeTab === 'checkin' && selectedIn && <ManagerStudentsCheckInArrivalFlow selectedIn={selectedIn} stepIn={stepIn} inChecks={inChecks} setInChecks={setInChecks} handlePrevIn={handlePrevIn} handleNextIn={handleNextIn} handleCompleteCheckIn={handleCompleteCheckIn} />}
            {activeTab === 'checkout' && selectedOut && <ManagerStudentsCheckInDepartureFlow selectedOut={selectedOut} stepOut={stepOut} outChecks={outChecks} setOutChecks={setOutChecks} handlePrevOut={handlePrevOut} handleNextOut={handleNextOut} handleCompleteCheckOut={handleCompleteCheckOut} />}
            
          </div>
        </div>
      </div>

    </div>
  );
}