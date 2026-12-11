'use client';
import React, { useState } from 'react';
import { 
  Users, Search, Plus, CheckCircle2, UserPlus, LogIn, LogOut, 
  X, MapPin, Phone, User, Clock, ShieldAlert, ArrowRight, FileText 
} from 'lucide-react';
import type { Visitor, VisitorStatus } from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_hooks/useManagerVisitorsRegister';

interface Props { selectedVisitor: Visitor | null; getStatusColor: (value: VisitorStatus) => string | undefined; handleUpdateStatus: (value: VisitorStatus) => void; }
export default function ManagerVisitorsRegisterDetails({ selectedVisitor, getStatusColor, handleUpdateStatus }: Props) {
  return (
            <div className="flex-1 flex flex-col min-h-0 bg-gray-50/30 overflow-y-auto">
              {!selectedVisitor ? (
                <div className="flex-1 flex items-center justify-center p-8 text-center text-secondary">
                  Select a visitor to view details
                </div>
              ) : (
                <>
                  {/* Header Info */}
                  <div className="p-6 border-b border-border/50 bg-card shrink-0">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider border ${getStatusColor(selectedVisitor.status)}`}>
                    Current Status: {selectedVisitor.status}
                  </span>
                  <span className="text-sm font-bold text-secondary">ID: {selectedVisitor.id}</span>
                </div>
                
                <h2 className="text-2xl font-black text-primary leading-tight">{selectedVisitor.visitorName}</h2>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-sm font-bold text-secondary flex items-center gap-1"><Phone className="w-4 h-4"/> {selectedVisitor.mobile}</span>
                  <span className="text-sm font-bold text-secondary flex items-center gap-1"><User className="w-4 h-4"/> {selectedVisitor.relation}</span>
                </div>
              </div>

              <div className="p-6 flex-1 space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
                    <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">Visiting</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-primary">{selectedVisitor.student}</p>
                        <p className="text-xs text-secondary flex items-center gap-1"><MapPin className="w-3 h-3"/> Room {selectedVisitor.room}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
                    <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">Details</p>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-primary"><span className="text-secondary">Purpose:</span> {selectedVisitor.purpose}</p>
                      <p className="text-sm font-medium text-primary"><span className="text-secondary">ID Proof:</span> {selectedVisitor.idProof}</p>
                      <p className="text-sm font-medium text-primary"><span className="text-secondary">Expected:</span> {selectedVisitor.expectedTime}</p>
                    </div>
                  </div>
                </div>

                {/* Visitor Flow Pipeline */}
                <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                  <h3 className="font-bold text-primary mb-6 flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-600" /> Visitor Flow Actions
                  </h3>
                  
                  <div className="flex flex-col md:flex-row items-center gap-2 w-full justify-between mb-8 overflow-x-auto hide-scrollbar">
                    
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-primary text-center">Request<br/>Submitted</span>
                    </div>
                    
                    <div className={`h-1 w-8 md:flex-1 md:w-auto ${selectedVisitor.status !== 'Request' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                    
                    <div className="flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        selectedVisitor.status !== 'Request' ? 'bg-green-500 text-white' : 'bg-indigo-100 text-indigo-600 border-2 border-indigo-200'
                      }`}>
                        {selectedVisitor.status !== 'Request' ? <CheckCircle2 className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
                      </div>
                      <span className={`text-xs font-bold text-center ${selectedVisitor.status !== 'Request' ? 'text-primary' : 'text-secondary'}`}>Approval</span>
                    </div>
                    
                    <div className={`h-1 w-8 md:flex-1 md:w-auto ${selectedVisitor.status === 'Inside' || selectedVisitor.status === 'Exit' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                    
                    <div className="flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        selectedVisitor.status === 'Inside' || selectedVisitor.status === 'Exit' ? 'bg-green-500 text-white' : 
                        selectedVisitor.status === 'Approved' ? 'bg-indigo-100 text-indigo-600 border-2 border-indigo-200' : 'bg-gray-100 text-gray-400 border-2 border-gray-200'
                      }`}>
                        {selectedVisitor.status === 'Inside' || selectedVisitor.status === 'Exit' ? <CheckCircle2 className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
                      </div>
                      <span className={`text-xs font-bold text-center ${selectedVisitor.status === 'Inside' || selectedVisitor.status === 'Exit' ? 'text-primary' : 'text-secondary'}`}>Visitor<br/>Entry</span>
                      {selectedVisitor.entryTime && <span className="text-[10px] text-green-600 font-bold">{selectedVisitor.entryTime}</span>}
                    </div>
                    
                    <div className={`h-1 w-8 md:flex-1 md:w-auto ${selectedVisitor.status === 'Exit' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                    
                    <div className="flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        selectedVisitor.status === 'Exit' ? 'bg-green-500 text-white' : 
                        selectedVisitor.status === 'Inside' ? 'bg-indigo-100 text-indigo-600 border-2 border-indigo-200' : 'bg-gray-100 text-gray-400 border-2 border-gray-200'
                      }`}>
                        {selectedVisitor.status === 'Exit' ? <CheckCircle2 className="w-5 h-5" /> : <LogOut className="w-5 h-5" />}
                      </div>
                      <span className={`text-xs font-bold text-center ${selectedVisitor.status === 'Exit' ? 'text-primary' : 'text-secondary'}`}>Visitor<br/>Exit</span>
                      {selectedVisitor.exitTime && <span className="text-[10px] text-green-600 font-bold">{selectedVisitor.exitTime}</span>}
                    </div>

                  </div>

                  {/* Operational Buttons */}
                  <div className="bg-page/50 p-4 rounded-xl border border-border flex justify-center gap-4">
                    {selectedVisitor.status === 'Request' && (
                      <button 
                        onClick={() => handleUpdateStatus('Approved')}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-5 h-5" /> Approve Visitor
                      </button>
                    )}
                    {selectedVisitor.status === 'Approved' && (
                      <button 
                        onClick={() => handleUpdateStatus('Inside')}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
                      >
                        <LogIn className="w-5 h-5" /> Record Entry Now
                      </button>
                    )}
                    {selectedVisitor.status === 'Inside' && (
                      <button 
                        onClick={() => handleUpdateStatus('Exit')}
                        className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
                      >
                        <LogOut className="w-5 h-5" /> Record Exit
                      </button>
                    )}
                    {selectedVisitor.status === 'Exit' && (
                      <div className="text-green-600 font-bold flex items-center gap-2 p-2">
                        <CheckCircle2 className="w-5 h-5" /> Visit Completed Successfully
                      </div>
                    )}
                  </div>

                </div>

              </div>
                </>
              )}
            </div>
  );
}
