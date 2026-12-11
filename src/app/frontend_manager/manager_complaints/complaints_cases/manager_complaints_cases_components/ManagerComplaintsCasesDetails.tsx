'use client';
import React, { useState } from 'react';
import { 
  MessageSquareWarning, Search, Filter, AlertCircle, CheckCircle2, 
  Clock, Image as ImageIcon, Send, User, MapPin, Briefcase, 
  ChevronRight, Wrench, XCircle, RotateCcw, Zap, Droplets, 
  Wifi, ShieldAlert, Coffee, Armchair
} from 'lucide-react';
import type { Complaint, ComplaintStatus, ComplaintCategory, Priority } from '@/app/frontend_manager/manager_complaints/complaints_cases/manager_complaints_cases_types/ManagerComplaintsCasesViewTypes';

interface Props { selectedComplaint: Complaint | null; getStatusColor: (status: ComplaintStatus) => string | undefined; getCategoryIcon: (category: ComplaintCategory) => React.ReactNode; handlePriorityUpdate: (priority: Priority) => void; handleStatusUpdate: (status: ComplaintStatus) => void; handleAssign: () => void; handleResolve: () => void; newComment: string; setNewComment: (value: string) => void; handleAddComment: () => void; }
export default function ManagerComplaintsCasesDetails({ selectedComplaint, getStatusColor, getCategoryIcon, handlePriorityUpdate, handleStatusUpdate, handleAssign, handleResolve, newComment, setNewComment, handleAddComment }: Props) {
return (
        <div className="lg:col-span-2 bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col min-h-0 overflow-y-auto">
          {!selectedComplaint ? (
            <div className="flex-1 flex items-center justify-center text-secondary p-8 text-center">
              Select a complaint to view details
            </div>
          ) : (
            <>
              {/* Header Info */}
              <div className="p-6 border-b border-border/50 bg-page/30 shrink-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider border ${getStatusColor(selectedComplaint.status)}`}>
                  {selectedComplaint.status}
                </span>
                <span className="text-sm font-bold text-secondary">ID: {selectedComplaint.id}</span>
              </div>
              <span className="text-sm text-secondary font-medium">{selectedComplaint.dateCreated}</span>
            </div>
            
            <h2 className="text-2xl font-black text-primary leading-tight mb-4">{selectedComplaint.title}</h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-card px-3 py-2 rounded-lg border border-border">
                <p className="text-[10px] font-black text-secondary uppercase tracking-wider">Student</p>
                <p className="text-sm font-bold text-primary mt-0.5 flex items-center gap-1"><User className="w-3.5 h-3.5"/> {selectedComplaint.student}</p>
              </div>
              <div className="bg-card px-3 py-2 rounded-lg border border-border">
                <p className="text-[10px] font-black text-secondary uppercase tracking-wider">Room</p>
                <p className="text-sm font-bold text-primary mt-0.5 flex items-center gap-1"><MapPin className="w-3.5 h-3.5"/> {selectedComplaint.room}</p>
              </div>
              <div className="bg-card px-3 py-2 rounded-lg border border-border">
                <p className="text-[10px] font-black text-secondary uppercase tracking-wider">Category</p>
                <p className="text-sm font-bold text-primary mt-0.5 flex items-center gap-1">{getCategoryIcon(selectedComplaint.category)} {selectedComplaint.category}</p>
              </div>
              <div className="bg-card px-3 py-2 rounded-lg border border-border">
                <p className="text-[10px] font-black text-secondary uppercase tracking-wider">Priority</p>
                <select 
                  value={selectedComplaint.priority}
                  onChange={(e) => handlePriorityUpdate(e.target.value as Priority)}
                  disabled={selectedComplaint.status === 'Closed'}
                  className={`text-sm font-bold mt-0.5 bg-transparent focus:outline-none cursor-pointer w-full ${selectedComplaint.priority === 'High' ? 'text-red-600' : selectedComplaint.priority === 'Medium' ? 'text-orange-600' : 'text-green-600'}`}
                >
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>
              </div>
            </div>
            
            <div className="mt-4 p-4 bg-page rounded-xl border border-border text-primary text-sm leading-relaxed">
              {selectedComplaint.description}
            </div>
          </div>

          <div className="p-6 flex-1 space-y-6">
            
            {/* Resolution Box if resolved/closed */}
            {(selectedComplaint.status === 'Resolved' || selectedComplaint.status === 'Closed') && selectedComplaint.resolution && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-green-900">Resolution Provided</h4>
                  <p className="text-sm text-green-800 mt-1">{selectedComplaint.resolution}</p>
                </div>
              </div>
            )}

            {/* Manager Action Lifecycle Tracker */}
            {selectedComplaint.status !== 'Closed' && (
              <div className="bg-page/50 border border-border rounded-xl p-5">
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-indigo-600"/> Lifecycle Actions
                </h3>
                
                <div className="flex flex-wrap items-center gap-3">
                  {selectedComplaint.status === 'New' && (
                    <button onClick={() => handleStatusUpdate('Reviewed')} className="px-4 py-2 bg-orange-100 text-orange-700 hover:bg-orange-200 rounded-lg text-sm font-bold transition-all border border-orange-200">
                      Mark as Reviewed
                    </button>
                  )}
                  
                  {(selectedComplaint.status === 'New' || selectedComplaint.status === 'Reviewed') && (
                    <button onClick={handleAssign} className="px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg text-sm font-bold transition-all border border-blue-200">
                      Assign to Staff
                    </button>
                  )}

                  {selectedComplaint.status === 'Assigned' && (
                    <>
                      <div className="text-sm font-bold text-blue-700 px-3 py-2 bg-blue-50 rounded-lg border border-blue-100 flex items-center gap-2">
                        <Briefcase className="w-4 h-4"/> Assigned to: {selectedComplaint.assignedTo}
                      </div>
                      <button onClick={() => handleStatusUpdate('In Progress')} className="px-4 py-2 bg-purple-100 text-purple-700 hover:bg-purple-200 rounded-lg text-sm font-bold transition-all border border-purple-200">
                        Mark In Progress
                      </button>
                    </>
                  )}

                  {selectedComplaint.status === 'In Progress' && (
                    <button onClick={handleResolve} className="px-4 py-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg text-sm font-bold transition-all border border-green-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4"/> Add Resolution & Resolve
                    </button>
                  )}
                  
                  {selectedComplaint.status === 'Resolved' && (
                    <button onClick={() => handleStatusUpdate('Closed')} className="px-4 py-2 bg-gray-800 text-white hover:bg-gray-900 rounded-lg text-sm font-bold transition-all flex items-center gap-2">
                      <XCircle className="w-4 h-4"/> Close Complaint
                    </button>
                  )}
                </div>
              </div>
            )}
            
            {selectedComplaint.status === 'Closed' && (
              <div className="flex justify-end">
                <button onClick={() => handleStatusUpdate('In Progress')} className="px-4 py-2 bg-card text-orange-600 border border-orange-200 dark:border-orange-800 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg text-sm font-bold transition-all flex items-center gap-2 shadow-sm">
                  <RotateCcw className="w-4 h-4"/> Reopen Complaint
                </button>
              </div>
            )}

            {/* Comment Thread */}
            <div className="border border-border/50 rounded-xl overflow-hidden flex flex-col">
              <div className="p-3 bg-page/50 border-b border-border/50 font-bold text-primary flex items-center justify-between">
                <span>Discussion Thread</span>
                <span className="text-xs text-secondary font-medium">{(selectedComplaint.comments || []).length} updates</span>
              </div>
              
              <div className="p-4 space-y-4 max-h-60 overflow-y-auto bg-page/30">
                {(selectedComplaint.comments || []).map((cmt, idx) => (
                  <div key={idx} className={`flex flex-col ${cmt.isManager ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-secondary">{cmt.user}</span>
                      <span className="text-[10px] text-gray-400">{cmt.time}</span>
                    </div>
                    <div className={`px-4 py-2 rounded-2xl max-w-[80%] text-sm ${
                      cmt.isManager ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-card border border-border text-primary rounded-bl-none shadow-sm'
                    }`}>
                      {cmt.text}
                    </div>
                  </div>
                ))}
                {(selectedComplaint.comments || []).length === 0 && (
                  <div className="text-center text-xs text-secondary italic">No comments yet.</div>
                )}
              </div>

              {selectedComplaint.status !== 'Closed' && (
                <div className="p-3 bg-card border-t border-border flex items-center gap-2">
                  <button className="p-2 text-secondary hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                    <ImageIcon className="w-5 h-5" />
                  </button>
                  <input 
                    type="text" 
                    placeholder="Add an internal note or reply to student..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                    className="flex-1 px-3 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                  />
                  <button 
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
      </div>
);
}
