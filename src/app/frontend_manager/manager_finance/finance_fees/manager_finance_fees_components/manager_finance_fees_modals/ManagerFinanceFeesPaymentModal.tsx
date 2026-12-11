'use client';
import { Banknote, X, CheckCircle2 } from 'lucide-react';
import type { FormEvent } from 'react';
import type { StudentFee } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
import { calculateBalance } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_utils/ManagerFinanceFeesUtils';
export function ManagerFinanceFeesPaymentModal({ paymentModalOpen, selectedFee, setPaymentModalOpen, handleRecordPayment }: { paymentModalOpen: boolean; selectedFee: StudentFee | null; setPaymentModalOpen: (open: boolean) => void; handleRecordPayment: (e: FormEvent<HTMLFormElement>) => void }) {
return <>
      {paymentModalOpen && selectedFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div role="dialog" aria-label="Record offline or manual payment" className="bg-card w-full max-w-md max-h-[calc(100dvh-2rem)] rounded-2xl shadow-2xl flex flex-col overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 bg-page flex items-center justify-between">
              <h3 className="font-black text-primary flex items-center gap-2">
                <Banknote className="w-5 h-5 text-indigo-600" /> Record Offline/Manual Payment
              </h3>
              <button aria-label="Close payment" onClick={() => setPaymentModalOpen(false)} className="text-secondary hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleRecordPayment} className="p-6 space-y-4">
              
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-800 font-medium">
                Balance Due: <span className="font-black text-blue-900">₹ {calculateBalance(selectedFee.details).toLocaleString()}</span>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary" htmlFor="finance-payment-amount">Full Cash Amount (₹)</label>
                <input id="finance-payment-amount" name="amount" required readOnly type="number" value={calculateBalance(selectedFee.details)} className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-border-focus font-bold" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">Payment Mode</label>
                  <select aria-label="Payment mode" disabled className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-border-focus">
                    <option>Cash</option>
                    <option>UPI / QR</option>
                    <option>Bank Transfer</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Date</label>
                  <input aria-label="Payment date (system assigned)" readOnly type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-border-focus" />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary">Transaction ID / Reference (Optional)</label>
                <input aria-label="Transaction reference (unavailable)" disabled type="text" placeholder="Not supported by cash service" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-border-focus" />
              </div>

              <div className="flex items-center gap-2 mt-2">
                <input type="checkbox" id="receipt" disabled className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                <label htmlFor="receipt" className="text-sm text-secondary font-medium cursor-pointer">Receipt delivery unavailable</label>
              </div>

              <p className="text-sm text-secondary">Only full cash settlement is supported by the existing local service. Confirm the exact amount before recording. Partial payments, other modes and receipt delivery are not connected.</p>
              <label className="block text-sm font-bold text-secondary" htmlFor="finance-payment-confirm">Type PAY to confirm</label>
              <input id="finance-payment-confirm" name="confirmation" required pattern="PAY" autoComplete="off" className="w-full border rounded-lg px-3 py-2" />
              <div className="p-4 border-t border-border/50 bg-page flex flex-wrap items-center justify-end gap-3 mt-4 -mx-6 -mb-6">
                <button type="button" onClick={() => setPaymentModalOpen(false)} className="px-4 py-2 font-bold text-secondary hover:text-primary transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Save Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}</>;
}
