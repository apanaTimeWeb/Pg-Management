'use client';
import { ShieldAlert, X, LogOut } from 'lucide-react';
import type { FormEvent } from 'react';
export function ManagerStudentsLeavesEmergencyModal({ emergencyModalOpen, setEmergencyModalOpen, handleEmergencySubmit }: { emergencyModalOpen: boolean; setEmergencyModalOpen: (open: boolean) => void; handleEmergencySubmit: (e: FormEvent) => void }) {
return <>

      {emergencyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div className="bg-card w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 bg-red-50 flex items-center justify-between">
              <h3 className="font-black text-red-700 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" /> Log Emergency Leave
              </h3>
              <button aria-label="Close" onClick={() => setEmergencyModalOpen(false)} className="text-red-700 hover:text-red-900">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleEmergencySubmit} className="p-6 space-y-4">
              
              <div className="p-3 bg-red-100 border border-red-200 rounded-lg text-sm text-red-800 font-medium mb-2">
                Use this only when a student has to leave immediately due to an emergency and cannot raise a request themselves.
              </div>

              <div>
                <label className="text-sm font-bold text-secondary">Select Student</label>
                <select aria-label="Select Student" required className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-red-500">
                  <option value="">-- Choose Student --</option>
                  <option value="1">Rahul Sharma (102)</option>
                  <option value="2">Amit Kumar (205)</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary">Reason / Destination</label>
                <input aria-label="Reason / Destination" required type="text" placeholder="Where are they going and why?" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-red-500" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">Emergency Contact</label>
                  <input aria-label="Emergency Contact" required type="text" placeholder="Mobile / Relation" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Expected Return</label>
                  <input aria-label="Expected Return" required type="datetime-local" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-red-500" />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary text-red-600">Audit Note (Mandatory)</label>
                <textarea aria-label="Audit Note (Mandatory)" required rows={2} placeholder="Explain why manager approval was given instantly..." className="w-full px-4 py-2 mt-1 border border-red-200 bg-red-50 rounded-lg focus:outline-none focus:border-red-500 resize-none"></textarea>
              </div>

              <div className="p-4 border-t border-border/50 bg-gray-50 flex items-center justify-end gap-3 mt-4 -mx-6 -mb-6">
                <button type="button" onClick={() => setEmergencyModalOpen(false)} className="px-4 py-2 font-bold text-secondary hover:text-primary transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> Approve & Mark Exit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
</>;
}
