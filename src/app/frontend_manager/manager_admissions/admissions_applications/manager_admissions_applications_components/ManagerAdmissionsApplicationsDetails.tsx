'use client';

import React from 'react';
import { Phone, Mail, ArrowRight, CheckCircle2, MessageSquare, FileText, UserCheck, Bed, ShieldAlert, Send, XCircle } from 'lucide-react';
import type { AdmissionCandidate, AdmissionStage } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_types/ManagerAdmissionsApplicationsTypes';
import { getStageColor } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_utils/ManagerAdmissionsApplicationsUtils';

interface Props {
  selectedCandidate: AdmissionCandidate;
  handleUpdateStage: (stage: AdmissionStage) => void;
  handleDocumentVerify: () => void;
  handleAllocateRoom: () => void;
}

export function ManagerAdmissionsApplicationsDetails({ selectedCandidate, handleUpdateStage, handleDocumentVerify, handleAllocateRoom }: Props) {
  return (

          <div className="flex-1 flex flex-col min-h-0 bg-page/30 overflow-y-auto">
            
            {/* Header Info */}
            <div className="p-6 border-b border-border/50 bg-card shrink-0">
              <div className="flex items-center justify-between mb-3">
                <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider border ${getStageColor(selectedCandidate.stage)}`}>
                  Pipeline Stage: {selectedCandidate.stage}
                </span>
                <span className="text-sm font-bold text-secondary">ID: {selectedCandidate.id}</span>
              </div>
              
              <h2 className="text-2xl font-black text-primary leading-tight">{selectedCandidate.name}</h2>
              <div className="flex items-center gap-4 mt-2">
                <a href={`tel:${selectedCandidate.mobile}`} className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"><Phone className="w-4 h-4"/> {selectedCandidate.mobile}</a>
                <a href={`mailto:${selectedCandidate.email}`} className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"><Mail className="w-4 h-4"/> {selectedCandidate.email}</a>
              </div>
            </div>

            <div className="p-6 flex-1 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
                  <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">Requirements</p>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-primary"><span className="text-secondary">Pref Room Type:</span> {selectedCandidate.preferredRoomType}</p>
                    <p className="text-sm font-medium text-primary"><span className="text-secondary">Expected Join Date:</span> Immediate</p>
                  </div>
                </div>
                
                <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
                  <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">Allocation & Docs</p>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-primary flex items-center justify-between">
                      <span className="text-secondary">Docs Status:</span> 
                      <span className={`font-bold ${selectedCandidate.documentsStatus === 'Verified' ? 'text-green-600' : 'text-orange-600'}`}>{selectedCandidate.documentsStatus}</span>
                    </p>
                    <p className="text-sm font-medium text-primary flex items-center justify-between">
                      <span className="text-secondary">Assigned Room:</span> 
                      {selectedCandidate.assignedRoom ? <span className="font-bold text-indigo-600">Rm {selectedCandidate.assignedRoom} - {selectedCandidate.assignedBed}</span> : <span className="italic text-gray-400">Not assigned</span>}
                    </p>
                  </div>
                </div>
              </div>

              {/* Pipeline Flow Visualization */}
              <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                <h3 className="font-bold text-primary mb-6 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5 text-indigo-600" /> Operational Pipeline
                </h3>
                
                <div className="flex flex-col md:flex-row items-center gap-2 w-full justify-between mb-8 overflow-x-auto hide-scrollbar">
                  
                  {['Enquiry', 'Application', 'Verification', 'Room/Bed', 'Approved'].map((step, idx, arr) => {
                    const stepMap: Record<string, number> = {'Enquiry': 1, 'Application': 2, 'Verification': 3, 'Room/Bed': 4, 'Approved': 5};
                    let currentStepVal = stepMap[selectedCandidate.stage] || 0;
                    if(selectedCandidate.stage === 'Waiting List') currentStepVal = 4.5;
                    if(selectedCandidate.stage === 'Rejected') currentStepVal = -1;

                    const thisStepVal = stepMap[step] ?? 0;
                    const isPassed = currentStepVal >= thisStepVal;
                    const isCurrent = currentStepVal === thisStepVal;

                    return (
                      <React.Fragment key={step}>
                        <div className="flex flex-col items-center gap-2 z-10">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isPassed && !isCurrent ? 'bg-green-500 text-white' :
                            isCurrent ? 'bg-indigo-100 text-indigo-600 border-2 border-indigo-200 ring-4 ring-indigo-50' : 
                            'bg-page text-secondary border-2 border-border'
                          }`}>
                            {isPassed && !isCurrent ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm font-bold">{idx+1}</span>}
                          </div>
                          <span className={`text-xs font-bold text-center ${isPassed || isCurrent ? 'text-primary' : 'text-secondary'}`}>{step}</span>
                        </div>
                        {idx < arr.length - 1 && (
                          <div className={`h-1 w-8 md:flex-1 md:w-auto ${currentStepVal > thisStepVal ? 'bg-green-500' : 'bg-border'}`}></div>
                        )}
                      </React.Fragment>
                    );
                  })}

                </div>

                {/* Contextual Actions Based on Stage */}
                <div className="bg-page/50 p-5 rounded-xl border border-border flex flex-col gap-3">
                  <h4 className="text-sm font-bold text-secondary uppercase tracking-wider mb-2">Manager Actions</h4>
                  
                  {selectedCandidate.stage === 'Enquiry' && (
                    <div className="flex flex-wrap gap-3">
                      <button className="bg-card border border-border text-primary hover:bg-page px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2"><MessageSquare className="w-4 h-4"/> Send Follow-up</button>
                      <button onClick={() => handleUpdateStage('Application')} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2">Convert to Application <ArrowRight className="w-4 h-4"/></button>
                    </div>
                  )}

                  {selectedCandidate.stage === 'Application' && (
                    <div className="flex flex-wrap gap-3">
                      <button className="bg-card border border-border text-primary hover:bg-page px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2"><FileText className="w-4 h-4"/> Request Documents</button>
                      <button onClick={() => handleUpdateStage('Verification')} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2">Move to Verification <ArrowRight className="w-4 h-4"/></button>
                    </div>
                  )}

                  {selectedCandidate.stage === 'Verification' && (
                    <div className="flex flex-wrap gap-3">
                      <button 
                        onClick={handleDocumentVerify} 
                        disabled={selectedCandidate.documentsStatus === 'Verified'}
                        className="bg-white border border-border text-green-600 hover:bg-green-50 disabled:opacity-50 px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2"
                      >
                        <UserCheck className="w-4 h-4"/> {selectedCandidate.documentsStatus === 'Verified' ? 'Docs Verified' : 'Verify Documents'}
                      </button>
                      
                      {!selectedCandidate.assignedRoom && (
                        <button onClick={handleAllocateRoom} className="bg-white border border-border text-primary hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2"><Bed className="w-4 h-4"/> Allocate Room/Bed</button>
                      )}

                      {selectedCandidate.ownerApprovalRequired && (
                        <div className="w-full mt-2 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-2">
                          <ShieldAlert className="w-5 h-5 text-orange-600 shrink-0" />
                          <div>
                            <p className="text-sm font-bold text-orange-900">Owner Approval Required</p>
                            <p className="text-xs text-orange-800">Special discount or policy exception requested. You must send this to the Owner for final approval before admission.</p>
                            <button className="mt-2 bg-orange-600 text-white px-3 py-1.5 rounded text-xs font-bold shadow-sm flex items-center gap-1"><Send className="w-3 h-3"/> Request Owner Approval</button>
                          </div>
                        </div>
                      )}

                      {(!selectedCandidate.ownerApprovalRequired && selectedCandidate.documentsStatus === 'Verified' && selectedCandidate.assignedRoom) && (
                        <button onClick={() => handleUpdateStage('Approved')} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2">Approve Admission <CheckCircle2 className="w-4 h-4"/></button>
                      )}
                    </div>
                  )}

                  {selectedCandidate.stage === 'Approved' && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-green-900 flex items-center gap-2"><CheckCircle2 className="w-5 h-5"/> Admission Approved</h4>
                        <p className="text-sm text-green-800 mt-1">Student is ready for Check-In. Please proceed to the Check-In / Check-Out module.</p>
                      </div>
                      <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm">Schedule Check-In</button>
                    </div>
                  )}

                  {selectedCandidate.stage === 'Waiting List' && (
                    <div className="flex flex-wrap gap-3">
                      <button onClick={handleAllocateRoom} className="bg-white border border-border text-primary hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2"><Bed className="w-4 h-4"/> Check Availability & Allocate</button>
                    </div>
                  )}

                  {(selectedCandidate.stage === 'Enquiry' || selectedCandidate.stage === 'Application' || selectedCandidate.stage === 'Verification') && (
                    <div className="w-full pt-3 mt-2 border-t border-border/50">
                      <button onClick={() => handleUpdateStage('Rejected')} className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1"><XCircle className="w-3 h-3"/> Reject Application</button>
                    </div>
                  )}

                </div>

              </div>
            </div>

          </div>
  );
}
