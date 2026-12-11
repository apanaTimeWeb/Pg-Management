'use client';
import React, { useState } from 'react';
import { 
  Users, Search, Plus, CheckCircle2, UserPlus, LogIn, LogOut, 
  X, MapPin, Phone, User, Clock, ShieldAlert, ArrowRight, FileText 
} from 'lucide-react';
import type { Visitor, VisitorStatus } from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_hooks/useManagerVisitorsRegister';

interface Props { setAddModalOpen: (value: boolean) => void; }
export default function ManagerVisitorsRegisterHeader({ setAddModalOpen }: Props) {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <Users className="w-6 h-6"/>
            </div>
            Visitor Management
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Approve requests and track visitor entries and exits.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setAddModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all"
          >
            <UserPlus className="w-4 h-4" /> Add Visitor
          </button>
        </div>
      </div>
  );
}
