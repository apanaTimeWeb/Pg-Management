'use client';
import React, { useState } from 'react';
import { 
  Users, Search, Plus, CheckCircle2, UserPlus, LogIn, LogOut, 
  X, MapPin, Phone, User, Clock, ShieldAlert, ArrowRight, FileText 
} from 'lucide-react';
import type { Visitor, VisitorStatus } from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_hooks/useManagerVisitorsRegister';

interface Props { setAddModalOpen: (value: boolean) => void; handleAddVisitor: (e: React.FormEvent) => void; }
export default function ManagerVisitorsRegisterAddModal({ setAddModalOpen, handleAddVisitor }: Props) {
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div role="dialog" aria-label="Add New Visitor" className="bg-card w-full max-w-lg max-h-[calc(100dvh-2rem)] rounded-2xl shadow-2xl flex flex-col overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 bg-page/80 flex items-center justify-between">
              <h3 className="font-black text-primary flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-indigo-600" /> Add New Visitor
              </h3>
              <button type="button" aria-label="Close add visitor" onClick={() => setAddModalOpen(false)} className="text-secondary hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddVisitor} className="p-6 space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">Visitor Name</label>
                  <input aria-label="Visitor Name" required type="text" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Mobile No.</label>
                  <input aria-label="Mobile No." required type="text" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">Student Name</label>
                  <input aria-label="Student Name" required type="text" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Relation</label>
                  <input aria-label="Relation" required type="text" placeholder="e.g. Father, Friend" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary">Purpose of Visit</label>
                <input aria-label="Purpose of Visit" required type="text" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">ID Proof (Verified)</label>
                  <input aria-label="ID Proof (Verified)" required type="text" placeholder="e.g. Aadhar Card" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Expected Entry Time</label>
                  <input aria-label="Expected Entry Time" required type="time" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div className="p-4 border-t border-border/50 bg-page flex flex-wrap items-center justify-end gap-3 mt-4 -mx-6 -mb-6">
                <button type="button" onClick={() => setAddModalOpen(false)} className="px-4 py-2 font-bold text-secondary hover:text-primary transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all">
                  Register Visitor
                </button>
              </div>
            </form>
          </div>
        </div>
  );
}
