'use client';
import { Lock, FileText, Zap, Banknote, Bell, Plus, Receipt, History, CreditCard } from 'lucide-react';
import type { StudentFee } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
import { getStatusColor, calculateTotalDue, calculateBalance } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_utils/ManagerFinanceFeesUtils';
export function ManagerFinanceFeesDetails({ selectedFee, setPaymentModalOpen, handleSendReminder }: { selectedFee: StudentFee | null; setPaymentModalOpen: (open: boolean) => void; handleSendReminder: (name: string) => void }) {
return (
          <div className="flex-1 flex flex-col min-h-0 bg-gray-50/30 overflow-y-auto relative">
            
            {/* Restricted Banner */}
            <div className="absolute top-0 inset-x-0 p-2 bg-gray-900 text-white text-[10px] font-bold text-center flex items-center justify-center gap-2 z-20">
              <Lock className="w-3 h-3" /> Owner Restricted Features: Plan Pricing, Global Fee Rules, Major Discounts, Refund Approvals.
            </div>

            {!selectedFee ? (
              <div className="flex-1 flex flex-col items-center justify-center text-secondary p-8 text-center pt-12">
                <FileText className="w-12 h-12 mb-4 text-border" />
                <p>Select a fee record to view details</p>
              </div>
            ) : (
              <>
                {/* Header Info */}
                <div className="p-6 pt-12 border-b border-border/50 bg-card shrink-0 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider border ${getStatusColor(selectedFee.status)}`}>
                      Status: {selectedFee.status}
                    </span>
                    <span className="text-sm font-bold text-secondary">Due Date: {selectedFee.dueDate}</span>
                  </div>
                  
                  <h2 className="text-2xl font-black text-primary leading-tight">{selectedFee.student}</h2>
                  <p className="text-sm font-bold text-secondary mt-1">Room {selectedFee.room}</p>
                </div>

                <div className="p-6 flex-1 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Breakdown */}
                <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-border/50 bg-page/30">
                    <h3 className="font-bold text-primary flex items-center gap-2"><FileText className="w-4 h-4 text-indigo-600"/> Fee Breakdown</h3>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-secondary font-medium">Monthly Rent</span>
                      <span className="font-bold text-primary">₹ {selectedFee.details.rent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-secondary font-medium">Mess Fee</span>
                      <span className="font-bold text-primary">₹ {selectedFee.details.mess.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-secondary font-medium">Electricity</span>
                      <span className="font-bold text-primary">₹ {selectedFee.details.electricity.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-secondary font-medium">Other Charges</span>
                      <span className="font-bold text-primary">₹ {selectedFee.details.other.toLocaleString()}</span>
                    </div>
                    {selectedFee.details.fine > 0 && (
                      <div className="flex justify-between items-center text-sm text-red-600">
                        <span className="font-medium">Late Fine</span>
                        <span className="font-bold">₹ {selectedFee.details.fine.toLocaleString()}</span>
                      </div>
                    )}
                    {selectedFee.details.discount > 0 && (
                      <div className="flex justify-between items-center text-sm text-green-600">
                        <span className="font-medium">Discount</span>
                        <span className="font-bold">- ₹ {selectedFee.details.discount.toLocaleString()}</span>
                      </div>
                    )}
                    
                    <div className="pt-3 border-t border-border/50 flex justify-between items-center">
                      <span className="font-black text-primary">Total Amount</span>
                      <span className="font-black text-primary">₹ {calculateTotalDue(selectedFee.details).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-green-600">
                      <span className="font-bold">Amount Paid</span>
                      <span className="font-bold">- ₹ {selectedFee.details.paid.toLocaleString()}</span>
                    </div>
                    <div className="pt-3 border-t-2 border-dashed border-border/50 flex justify-between items-center text-lg">
                      <span className="font-black text-primary">Balance Due</span>
                      <span className={`font-black ${calculateBalance(selectedFee.details) > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        ₹ {calculateBalance(selectedFee.details).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions & History */}
                <div className="space-y-6">
                  
                  <div className="bg-card p-5 rounded-2xl border border-border shadow-sm space-y-3">
                    <h3 className="font-bold text-primary flex items-center gap-2 mb-4"><Zap className="w-4 h-4 text-indigo-600"/> Operational Actions</h3>
                    
                    {calculateBalance(selectedFee.details) > 0 && (
                      <button onClick={() => setPaymentModalOpen(true)} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2">
                        <Banknote className="w-4 h-4" /> Record Payment
                      </button>
                    )}
                    
                    {selectedFee.status === 'Overdue' && calculateBalance(selectedFee.details) > 0 && (
                      <button onClick={() => handleSendReminder(selectedFee.student)} className="w-full py-3 bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-100 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                        <Bell className="w-4 h-4" /> Send Payment Reminder
                      </button>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <button disabled title="Not connected to a verified service" className="py-2.5 bg-page text-secondary border border-border hover:bg-gray-100 hover:text-primary rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5">
                        <Plus className="w-3.5 h-3.5" /> Add Charge
                      </button>
                      <button className="py-2.5 bg-page text-secondary border border-border hover:bg-gray-100 hover:text-primary rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5">
                        <Receipt className="w-3.5 h-3.5" /> View Receipt
                      </button>
                    </div>
                  </div>

                  <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
                    <h3 className="font-bold text-primary flex items-center gap-2 mb-4"><History className="w-4 h-4 text-indigo-600"/> Payment History</h3>
                    <p className="text-xs text-secondary mb-2">Invoice status only; transaction history is not connected.</p>
                    
                    {selectedFee.details.paid > 0 ? (
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-page/50 rounded-lg border border-border/50 text-sm">
                          <div>
                            <p className="font-bold text-primary">₹ {selectedFee.details.paid.toLocaleString()}</p>
                            <p className="text-xs text-secondary flex items-center gap-1 mt-0.5"><CreditCard className="w-3 h-3"/> Method unavailable</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-200">Invoice marked paid</p>
                            <p className="text-[10px] text-secondary mt-1">Date unavailable</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-4 text-sm text-secondary italic">No payments recorded yet for this billing cycle.</div>
                    )}
                  </div>

                </div>
              </div>

            </div>
              </>
            )}
          </div>);
}
