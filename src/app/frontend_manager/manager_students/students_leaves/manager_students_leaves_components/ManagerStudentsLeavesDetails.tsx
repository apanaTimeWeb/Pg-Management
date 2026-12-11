'use client';
import { CalendarOff, AlertTriangle, CheckCircle2, XCircle, LogOut, LogIn, Clock, MapPin, Phone, FileText } from 'lucide-react';
import type { LeaveRequest, LeaveStatus } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_types/ManagerStudentsLeavesTypes';
import { getStatusColor } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_utils/ManagerStudentsLeavesUtils';
export function ManagerStudentsLeavesDetails({ selectedLeave, handleUpdateStatus, handleReject }: { selectedLeave: LeaveRequest | null; handleUpdateStatus: (status: LeaveStatus) => void; handleReject: () => void }) {
  return (

          <div className="flex-1 flex flex-col min-h-0 bg-gray-50/30 overflow-y-auto">
            {!selectedLeave ? (
              <div className="flex-1 flex items-center justify-center text-secondary">
                Select a leave request to view details
              </div>
            ) : (
              <>
                {/* Header Info */}
                <div className="p-6 border-b border-border/50 bg-card shrink-0 relative overflow-hidden">
                  {selectedLeave.isEmergency && (
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <AlertTriangle className="w-24 h-24 text-red-500" />
                </div>
              )}
              
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider border ${getStatusColor(selectedLeave.status)}`}>
                  Status: {selectedLeave.status}
                </span>
                <span className="text-sm font-bold text-secondary">Request ID: {selectedLeave.id}</span>
              </div>
              
              <h2 className="text-2xl font-black text-primary leading-tight relative z-10">{selectedLeave.student}</h2>
              <div className="flex items-center gap-4 mt-2 relative z-10">
                <span className="text-sm font-bold text-secondary flex items-center gap-1 bg-page px-2 py-1 rounded border border-border">Room {selectedLeave.room}</span>
                <span className="text-sm font-bold text-secondary flex items-center gap-1"><Phone className="w-4 h-4"/> {selectedLeave.contact}</span>
              </div>
            </div>

            <div className="p-6 flex-1 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card p-5 rounded-xl border border-border shadow-sm">
                  <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-4 border-b border-border/50 pb-2">Leave Details</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-secondary">Leave Type</p>
                      <p className="font-bold text-primary">{selectedLeave.leaveType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-secondary">Reason</p>
                      <p className="font-bold text-primary">{selectedLeave.reason}</p>
                    </div>
                    <div>
                      <p className="text-xs text-secondary">Destination</p>
                      <p className="font-bold text-primary flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-indigo-500"/> {selectedLeave.destination}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card p-5 rounded-xl border border-border shadow-sm">
                  <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-4 border-b border-border/50 pb-2">Schedule & Timing</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-secondary">Start Date</p>
                      <p className="font-bold text-primary">{selectedLeave.startDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-secondary">End Date</p>
                      <p className="font-bold text-primary">{selectedLeave.endDate}</p>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs text-secondary">Expected Return</p>
                      <p className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1"><Clock className="w-3.5 h-3.5"/> {selectedLeave.expectedReturn}</p>
                    </div>
                  </div>
                </div>
              </div>

              {selectedLeave.status === 'Overdue Return' && (
                <div className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-red-900 dark:text-red-400">Student is Overdue!</h4>
                    <p className="text-sm text-red-800 dark:text-red-300 mt-1">The student was expected to return by <b>{selectedLeave.expectedReturn}</b>. Please contact the student or their registered emergency contact immediately.</p>
                  </div>
                </div>
              )}

              {/* Leave Lifecycle Pipeline */}
              <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                <h3 className="font-bold text-primary mb-6 flex items-center gap-2">
                  <CalendarOff className="w-5 h-5 text-indigo-600" /> Action Flow
                </h3>
                
                <div className="flex flex-col md:flex-row items-center gap-2 w-full justify-between mb-8 overflow-x-auto hide-scrollbar">
                  
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-primary text-center">Request</span>
                  </div>
                  
                  <div className={`h-1 w-8 md:flex-1 md:w-auto ${selectedLeave.status !== 'Pending' ? (selectedLeave.status === 'Rejected' ? 'bg-red-500' : 'bg-green-500') : 'bg-gray-200'}`}></div>
                  
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      selectedLeave.status === 'Rejected' ? 'bg-red-500 text-white' :
                      selectedLeave.status !== 'Pending' ? 'bg-green-500 text-white' : 'bg-indigo-100 text-indigo-600 border-2 border-indigo-200'
                    }`}>
                      {selectedLeave.status === 'Rejected' ? <XCircle className="w-5 h-5" /> : selectedLeave.status !== 'Pending' ? <CheckCircle2 className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                    </div>
                    <span className={`text-xs font-bold text-center ${selectedLeave.status !== 'Pending' ? (selectedLeave.status === 'Rejected' ? 'text-red-600' : 'text-primary') : 'text-secondary'}`}>
                      {selectedLeave.status === 'Rejected' ? 'Rejected' : 'Approval'}
                    </span>
                  </div>
                  
                  <div className={`h-1 w-8 md:flex-1 md:w-auto ${selectedLeave.status === 'Active Outing' || selectedLeave.status === 'Returned' || selectedLeave.status === 'Overdue Return' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                  
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      selectedLeave.status === 'Active Outing' || selectedLeave.status === 'Returned' || selectedLeave.status === 'Overdue Return' ? 'bg-green-500 text-white' : 
                      selectedLeave.status === 'Approved' ? 'bg-indigo-100 text-indigo-600 border-2 border-indigo-200' : 'bg-gray-100 text-gray-400 border-2 border-gray-200'
                    }`}>
                      {selectedLeave.status === 'Active Outing' || selectedLeave.status === 'Returned' || selectedLeave.status === 'Overdue Return' ? <CheckCircle2 className="w-5 h-5" /> : <LogOut className="w-5 h-5" />}
                    </div>
                    <span className={`text-xs font-bold text-center ${selectedLeave.status === 'Active Outing' || selectedLeave.status === 'Returned' || selectedLeave.status === 'Overdue Return' ? 'text-primary' : 'text-secondary'}`}>Exit Marked</span>
                  </div>
                  
                  <div className={`h-1 w-8 md:flex-1 md:w-auto ${selectedLeave.status === 'Returned' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                  
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      selectedLeave.status === 'Returned' ? 'bg-green-500 text-white' : 
                      selectedLeave.status === 'Active Outing' || selectedLeave.status === 'Overdue Return' ? 'bg-indigo-100 text-indigo-600 border-2 border-indigo-200' : 'bg-gray-100 text-gray-400 border-2 border-gray-200'
                    }`}>
                      {selectedLeave.status === 'Returned' ? <CheckCircle2 className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
                    </div>
                    <span className={`text-xs font-bold text-center ${selectedLeave.status === 'Returned' ? 'text-primary' : 'text-secondary'}`}>Return<br/>Marked</span>
                  </div>

                </div>

                {/* Operational Buttons */}
                <div className="bg-page/50 p-4 rounded-xl border border-border flex justify-center gap-4">
                  {selectedLeave.status === 'Pending' && (
                    <>
                      <button 
                        onClick={handleReject}
                        className="bg-card border border-border text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 hover:border-red-200 px-6 py-3 rounded-xl font-bold shadow-sm transition-all flex items-center gap-2"
                      >
                        <XCircle className="w-5 h-5" /> Reject
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus('Approved')}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-5 h-5" /> Approve Leave
                      </button>
                    </>
                  )}
                  
                  {selectedLeave.status === 'Approved' && (
                    <button 
                      onClick={() => handleUpdateStatus('Active Outing')}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
                    >
                      <LogOut className="w-5 h-5" /> Mark Exit (Student Left)
                    </button>
                  )}
                  
                  {(selectedLeave.status === 'Active Outing' || selectedLeave.status === 'Overdue Return') && (
                    <button 
                      onClick={() => handleUpdateStatus('Returned')}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
                    >
                      <LogIn className="w-5 h-5" /> Mark Returned
                    </button>
                  )}
                  
                  {selectedLeave.status === 'Returned' && (
                    <div className="text-green-600 font-bold flex items-center gap-2 p-2">
                      <CheckCircle2 className="w-5 h-5" /> Cycle Completed
                    </div>
                  )}
                  {selectedLeave.status === 'Rejected' && (
                    <div className="text-red-600 font-bold flex items-center gap-2 p-2">
                      <XCircle className="w-5 h-5" /> Request was Rejected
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
