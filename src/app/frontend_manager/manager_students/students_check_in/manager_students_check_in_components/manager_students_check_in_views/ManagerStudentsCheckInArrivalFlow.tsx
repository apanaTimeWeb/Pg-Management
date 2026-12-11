'use client';
import type { Dispatch, SetStateAction } from 'react';
import { CheckCircle2, Key, Bed, IndianRupee, Box, UserCheck, ArrowRight } from 'lucide-react';
import type { ProcessStep, StudentData } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_types/ManagerStudentsCheckInProcessTypes';
export function ManagerStudentsCheckInArrivalFlow({ selectedIn, stepIn, inChecks, setInChecks, handlePrevIn, handleNextIn, handleCompleteCheckIn }: { selectedIn: StudentData; stepIn: ProcessStep; inChecks: Record<number, boolean>; setInChecks: Dispatch<SetStateAction<Record<number, boolean>>>; handlePrevIn: () => void; handleNextIn: () => void; handleCompleteCheckIn: () => void }) {
  return (
<div className="flex flex-col h-full">
                
                <div className="p-6 border-b border-border/50 bg-card shrink-0">
                  <h2 className="text-xl font-black text-primary leading-tight">{selectedIn.name} <span className="text-sm font-bold text-secondary ml-2 bg-page px-2 py-1 rounded border border-border">Admission ID: {selectedIn.id}</span></h2>
                  <p className="text-sm font-bold text-secondary mt-1">Assigned: Room {selectedIn.room} • Bed {selectedIn.bed}</p>
                </div>

                <div className="p-6 flex-1 space-y-6">
                  
                  {/* Step Tracker */}
                  <div className="flex items-center justify-between relative before:absolute before:inset-0 before:top-1/2 before:-translate-y-1/2 before:h-1 before:bg-border/60 before:-z-10">
                    {[1,2,3,4,5].map(step => (
                      <div key={step} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-all ${
                        stepIn === step ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-950/50' : 
                        step < stepIn ? 'bg-green-500 text-white' : 'bg-card text-secondary border border-border'
                      }`}>
                        {step < stepIn ? <CheckCircle2 className="w-4 h-4"/> : step}
                      </div>
                    ))}
                  </div>

                  {/* Check-in Forms based on Step */}
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm min-h-[300px]">
                    
                    {stepIn === 1 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><UserCheck className="w-5 h-5 text-indigo-600"/> 1. Student Verification</h3>
                        <p className="text-sm text-secondary">Verify the student&apos;s identity against the approved admission documents.</p>
                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                          <input type="checkbox" checked={inChecks[1] ?? false} onChange={(e) => setInChecks(p => ({...p, 1: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-indigo-600" />
                          <span className="font-bold text-primary text-sm">I have physically verified the student and ID proofs.</span>
                        </label>
                      </div>
                    )}

                    {stepIn === 2 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><Bed className="w-5 h-5 text-indigo-600"/> 2. Room & Bed Confirmation</h3>
                        <p className="text-sm text-secondary">Confirm that the assigned room and bed are ready for check-in.</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-page border border-border rounded-xl">
                            <p className="text-xs font-bold text-secondary uppercase">Assigned Room</p>
                            <p className="font-black text-xl text-primary mt-1">{selectedIn.room}</p>
                          </div>
                          <div className="p-4 bg-page border border-border rounded-xl">
                            <p className="text-xs font-bold text-secondary uppercase">Assigned Bed</p>
                            <p className="font-black text-xl text-primary mt-1">{selectedIn.bed}</p>
                          </div>
                        </div>
                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                          <input type="checkbox" checked={inChecks[2] ?? false} onChange={(e) => setInChecks(p => ({...p, 2: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-indigo-600" />
                          <span className="font-bold text-primary text-sm">Room and Bed are clean, ready, and confirmed.</span>
                        </label>
                      </div>
                    )}

                    {stepIn === 3 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><IndianRupee className="w-5 h-5 text-indigo-600"/> 3. Payment & Deposit Verification</h3>
                        <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center justify-between">
                          <div>
                            <p className="font-bold text-green-900">Security Deposit: ₹ 10,000</p>
                            <p className="text-xs text-green-700 mt-0.5">Status: Paid Online</p>
                          </div>
                          <CheckCircle2 className="w-6 h-6 text-green-600" />
                        </div>
                        <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center justify-between">
                          <div>
                            <p className="font-bold text-green-900">First Month Rent: ₹ 8,000</p>
                            <p className="text-xs text-green-700 mt-0.5">Status: Paid Online</p>
                          </div>
                          <CheckCircle2 className="w-6 h-6 text-green-600" />
                        </div>
                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                          <input type="checkbox" checked={inChecks[3] ?? false} onChange={(e) => setInChecks(p => ({...p, 3: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-indigo-600" />
                          <span className="font-bold text-primary text-sm">Financial clearance verified.</span>
                        </label>
                      </div>
                    )}

                    {stepIn === 4 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><Box className="w-5 h-5 text-indigo-600"/> 4. Inventory Handover</h3>
                        <p className="text-sm text-secondary">Assign items to the student from the inventory.</p>
                        <div className="grid grid-cols-2 gap-3">
                          <label className="flex items-center gap-2 p-3 bg-page border border-border rounded-lg"><input type="checkbox" defaultChecked className="rounded text-indigo-600" /><span className="text-sm font-bold">1x Mattress</span></label>
                          <label className="flex items-center gap-2 p-3 bg-page border border-border rounded-lg"><input type="checkbox" defaultChecked className="rounded text-indigo-600" /><span className="text-sm font-bold">1x Pillow</span></label>
                          <label className="flex items-center gap-2 p-3 bg-page border border-border rounded-lg"><input type="checkbox" defaultChecked className="rounded text-indigo-600" /><span className="text-sm font-bold">1x Almirah</span></label>
                          <label className="flex items-center gap-2 p-3 bg-page border border-border rounded-lg"><input type="checkbox" defaultChecked className="rounded text-indigo-600" /><span className="text-sm font-bold">1x Bucket & Mug</span></label>
                        </div>
                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors mt-4">
                          <input type="checkbox" checked={inChecks[4] ?? false} onChange={(e) => setInChecks(p => ({...p, 4: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-indigo-600" />
                          <span className="font-bold text-primary text-sm">All selected inventory items handed over successfully.</span>
                        </label>
                      </div>
                    )}

                    {stepIn === 5 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><Key className="w-5 h-5 text-indigo-600"/> 5. Final Handover</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-bold text-secondary">Room/Cupboard Key Number</label>
                            <input aria-label="Room/Cupboard Key Number" type="text" placeholder="e.g. K-102-B" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                          </div>
                          <div>
                            <label className="text-sm font-bold text-secondary">Sub-meter Reading (Optional)</label>
                            <input aria-label="Sub-meter Reading (Optional)" type="number" placeholder="Current electricity meter reading" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                          </div>
                          <div>
                            <label className="text-sm font-bold text-secondary">Check-in Remarks</label>
                            <textarea aria-label="Check-in Remarks" rows={2} placeholder="Any notes..." className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500 resize-none"></textarea>
                          </div>
                        </div>
                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                          <input type="checkbox" checked={inChecks[5] ?? false} onChange={(e) => setInChecks(p => ({...p, 5: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-indigo-600" />
                          <span className="font-bold text-primary text-sm">Student has physically moved in. Check-in process complete.</span>
                        </label>
                      </div>
                    )}

                  </div>
                </div>

                {/* Footer Navigation */}
                <div className="p-4 border-t border-border/50 bg-page/30 flex items-center justify-between shrink-0">
                  <button 
                    onClick={handlePrevIn}
                    disabled={stepIn === 1}
                    className="px-6 py-2.5 bg-card border border-border/60 text-secondary hover:text-primary rounded-xl text-sm font-bold shadow-sm transition-all disabled:opacity-50"
                  >
                    Previous
                  </button>
                  
                  {stepIn < 5 ? (
                    <button 
                      onClick={handleNextIn}
                      disabled={!inChecks[stepIn]}
                      className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button 
                      onClick={handleCompleteCheckIn}
                      disabled={!inChecks[5]}
                      className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Complete Check-in (Mark Active)
                    </button>
                  )}
                </div>

              </div>
  );
}
