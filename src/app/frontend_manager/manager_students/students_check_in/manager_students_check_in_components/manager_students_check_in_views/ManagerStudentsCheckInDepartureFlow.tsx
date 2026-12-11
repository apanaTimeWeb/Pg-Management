'use client';
import type { Dispatch, SetStateAction } from 'react';
import { LogOut, Search, CheckCircle2, FileText, Key, Bed, IndianRupee, Box, ShieldAlert, ArrowRight } from 'lucide-react';
import type { ProcessStep, StudentData } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_types/ManagerStudentsCheckInProcessTypes';
export function ManagerStudentsCheckInDepartureFlow({ selectedOut, stepOut, outChecks, setOutChecks, handlePrevOut, handleNextOut, handleCompleteCheckOut }: { selectedOut: StudentData; stepOut: ProcessStep; outChecks: Record<number, boolean>; setOutChecks: Dispatch<SetStateAction<Record<number, boolean>>>; handlePrevOut: () => void; handleNextOut: () => void; handleCompleteCheckOut: () => void }) {
  return (
<div className="flex flex-col h-full">
                
                <div className="p-6 border-b border-border/50 bg-card shrink-0 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <LogOut className="w-24 h-24 text-orange-600" />
                  </div>
                  <h2 className="text-xl font-black text-primary leading-tight relative z-10">{selectedOut.name} <span className="text-sm font-bold text-secondary ml-2 bg-page px-2 py-1 rounded border border-border">Student ID: {selectedOut.id}</span></h2>
                  <p className="text-sm font-bold text-secondary mt-1 relative z-10">Checking out from: Room {selectedOut.room} • Bed {selectedOut.bed}</p>
                </div>

                <div className="p-6 flex-1 space-y-6">
                  
                  {/* Step Tracker */}
                  <div className="flex items-center justify-between relative before:absolute before:inset-0 before:top-1/2 before:-translate-y-1/2 before:h-1 before:bg-border/60 before:-z-10">
                    {[1,2,3,4,5].map(step => (
                      <div key={step} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-all ${
                        stepOut === step ? 'bg-orange-600 text-white ring-4 ring-orange-100 dark:ring-orange-950/50' : 
                        step < stepOut ? 'bg-green-500 text-white' : 'bg-card text-secondary border border-border'
                      }`}>
                        {step < stepOut ? <CheckCircle2 className="w-4 h-4"/> : step}
                      </div>
                    ))}
                  </div>

                  {/* Check-out Forms */}
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm min-h-[300px]">
                    
                    {stepOut === 1 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><IndianRupee className="w-5 h-5 text-orange-600"/> 1. Pending Dues Check</h3>
                        <p className="text-sm text-secondary">Check if there are any outstanding operational dues before proceeding.</p>
                        
                        <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center justify-between">
                          <div>
                            <p className="font-bold text-green-900">Current Balance: ₹ 0</p>
                            <p className="text-xs text-green-700 mt-0.5">All regular fees are cleared.</p>
                          </div>
                          <CheckCircle2 className="w-6 h-6 text-green-600" />
                        </div>

                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                          <input type="checkbox" checked={outChecks[1] ?? false} onChange={(e) => setOutChecks(p => ({...p, 1: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-orange-600" />
                          <span className="font-bold text-primary text-sm">I verify there are no pending operational dues.</span>
                        </label>
                      </div>
                    )}

                    {stepOut === 2 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><Search className="w-5 h-5 text-orange-600"/> 2. Room & Meter Inspection</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-bold text-secondary">Final Sub-meter Reading (Optional)</label>
                            <input aria-label="Final Sub-meter Reading (Optional)" type="number" placeholder="Reading at the time of exit" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-orange-500" />
                          </div>
                          <div>
                            <label className="text-sm font-bold text-secondary">Room Condition Note</label>
                            <textarea aria-label="Room Condition Note" rows={2} placeholder="e.g. Needs deep cleaning, Wall painted dirty..." className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-orange-500 resize-none"></textarea>
                          </div>
                        </div>
                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                          <input type="checkbox" checked={outChecks[2] ?? false} onChange={(e) => setOutChecks(p => ({...p, 2: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-orange-600" />
                          <span className="font-bold text-primary text-sm">Physical room inspection completed.</span>
                        </label>
                      </div>
                    )}

                    {stepOut === 3 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><Box className="w-5 h-5 text-orange-600"/> 3. Inventory & Keys Collection</h3>
                        <p className="text-sm text-secondary">Collect all items assigned to the student.</p>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <label className="flex items-center gap-2 p-3 bg-page border border-border rounded-lg"><input type="checkbox" className="rounded text-orange-600" /><span className="text-sm font-bold line-through text-secondary">1x Mattress (Returned)</span></label>
                          <label className="flex items-center gap-2 p-3 bg-page border border-border rounded-lg"><input type="checkbox" className="rounded text-orange-600" /><span className="text-sm font-bold line-through text-secondary">1x Pillow (Returned)</span></label>
                          <label className="flex items-center gap-2 p-3 bg-page border border-border rounded-lg"><input type="checkbox" className="rounded text-orange-600" /><span className="text-sm font-bold line-through text-secondary">1x Almirah Key (Returned)</span></label>
                          <label className="flex items-center gap-2 p-3 bg-page border border-border rounded-lg"><input type="checkbox" className="rounded text-orange-600" /><span className="text-sm font-bold line-through text-secondary">Room Key (Returned)</span></label>
                        </div>
                        
                        <div className="mt-4">
                          <label className="text-sm font-bold text-red-600">Report Damage / Lost Items (₹)</label>
                          <input aria-label="Report Damage / Lost Items (₹)" type="text" placeholder="e.g. Pillow lost (₹200)" className="w-full px-4 py-2 mt-1 border border-red-200 bg-red-50 rounded-lg focus:outline-none focus:border-red-500" />
                        </div>

                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors mt-4">
                          <input type="checkbox" checked={outChecks[3] ?? false} onChange={(e) => setOutChecks(p => ({...p, 3: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-orange-600" />
                          <span className="font-bold text-primary text-sm">Inventory and Keys collected. Damages recorded.</span>
                        </label>
                      </div>
                    )}

                    {stepOut === 4 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><FileText className="w-5 h-5 text-orange-600"/> 4. Prepare Settlement</h3>
                        
                        <div className="bg-gray-50 p-4 rounded-xl border border-border space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-secondary font-medium">Security Deposit</span>
                            <span className="font-bold">₹ 10,000</span>
                          </div>
                          <div className="flex justify-between text-sm text-red-600">
                            <span className="font-medium">Damage Charges (Step 3)</span>
                            <span className="font-bold">- ₹ 0</span>
                          </div>
                          <div className="flex justify-between text-sm text-red-600">
                            <span className="font-medium">Final Electricity Bill</span>
                            <span className="font-bold">- ₹ 450</span>
                          </div>
                          <div className="flex justify-between text-lg font-black border-t border-border pt-2 mt-2">
                            <span>Estimated Refund</span>
                            <span className="text-green-600">₹ 9,550</span>
                          </div>
                        </div>

                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors mt-4">
                          <input type="checkbox" checked={outChecks[4] ?? false} onChange={(e) => setOutChecks(p => ({...p, 4: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-orange-600" />
                          <span className="font-bold text-primary text-sm">Settlement calculation is ready to be sent to Owner.</span>
                        </label>
                      </div>
                    )}

                    {stepOut === 5 && (
                      <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                        <h3 className="font-bold text-primary flex items-center gap-2 text-lg"><ShieldAlert className="w-5 h-5 text-orange-600"/> 5. Final Approval & Release</h3>
                        
                        <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl flex items-start gap-3">
                          <ShieldAlert className="w-6 h-6 text-orange-600 shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-bold text-orange-900">Owner Authorization Required for Refund</h4>
                            <p className="text-sm text-orange-800 mt-1">As a manager, you have completed the operational check-out. The final settlement of ₹9,550 will be authorized and disbursed by the Owner.</p>
                          </div>
                        </div>

                        <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors mt-4">
                          <input type="checkbox" checked={outChecks[5] ?? false} onChange={(e) => setOutChecks(p => ({...p, 5: e.target.checked}))} className="w-5 h-5 rounded border-gray-300 text-orange-600" />
                          <span className="font-bold text-primary text-sm">Release the bed immediately (make it available for new booking).</span>
                        </label>
                      </div>
                    )}

                  </div>
                </div>

                {/* Footer Navigation */}
                <div className="p-4 border-t border-border/50 bg-page/30 flex items-center justify-between shrink-0">
                  <button 
                    onClick={handlePrevOut}
                    disabled={stepOut === 1}
                    className="px-6 py-2.5 bg-card border border-border/60 text-secondary hover:text-primary rounded-xl text-sm font-bold shadow-sm transition-all disabled:opacity-50"
                  >
                    Previous
                  </button>
                  
                  {stepOut < 5 ? (
                    <button 
                      onClick={handleNextOut}
                      disabled={!outChecks[stepOut]}
                      className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button 
                      onClick={handleCompleteCheckOut}
                      disabled={!outChecks[5]}
                      className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      <LogOut className="w-4 h-4" /> Complete Check-out & Send to Owner
                    </button>
                  )}
                </div>

              </div>
  );
}
