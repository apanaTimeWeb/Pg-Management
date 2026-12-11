'use client';

import { UserPlus, XCircle } from 'lucide-react';
import type { FormEvent } from 'react';

export function ManagerAdmissionsApplicationsNewEnquiryModal({ enquiryModalOpen, setEnquiryModalOpen, handleNewEnquiry }: { enquiryModalOpen: boolean; setEnquiryModalOpen: (open: boolean) => void; handleNewEnquiry: (event: FormEvent) => void }) {
  return (
    <>

      {enquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div className="bg-card w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 bg-page/80 flex items-center justify-between">
              <h3 className="font-black text-primary flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-indigo-600" /> Record New Enquiry
              </h3>
              <button aria-label="Close" onClick={() => setEnquiryModalOpen(false)} className="text-secondary hover:text-red-500">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleNewEnquiry} className="p-6 space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">Full Name</label>
                  <input aria-label="Full Name" required type="text" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Mobile No.</label>
                  <input aria-label="Mobile No." required type="text" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary">Email (Optional)</label>
                <input aria-label="Email (Optional)" type="email" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">Preferred Room Type</label>
                  <select aria-label="Preferred Room Type" required className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500">
                    <option>1 Sharing</option>
                    <option>2 Sharing</option>
                    <option>3 Sharing</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Expected Join Date</label>
                  <input aria-label="Expected Join Date" required type="date" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary">Remarks / Source</label>
                <input aria-label="Remarks / Source" type="text" placeholder="e.g. Walk-in, Google Ads, Reference" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
              </div>

              <div className="p-4 border-t border-border/50 bg-page/50 flex items-center justify-end gap-3 mt-4 -mx-6 -mb-6">
                <button type="button" onClick={() => setEnquiryModalOpen(false)} className="px-4 py-2 font-bold text-secondary hover:text-primary transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all">
                  Save Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
