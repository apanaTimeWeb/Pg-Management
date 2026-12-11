'use client';
import { LogOut, Lock } from 'lucide-react';
import type { ManagerStudentView } from '@/app/frontend_manager/manager_students/students_directory/manager_students_directory_hooks/useManagerStudentsDirectory';
export function ManagerStudentsDirectoryEditProfileModal({ editModalOpen, setEditModalOpen, selectedStudent }: { editModalOpen: boolean; setEditModalOpen: (open: boolean) => void; selectedStudent: ManagerStudentView }) {
  return <>

      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div className="bg-card w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 bg-page/80 flex items-center justify-between">
              <h3 className="font-black text-primary flex items-center gap-2">
                Edit Student Profile
              </h3>
              <button aria-label="Close" onClick={() => setEditModalOpen(false)} className="text-secondary hover:text-red-500">
                <LogOut className="w-5 h-5 rotate-180" />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); setEditModalOpen(false); alert('Profile updated successfully.'); }} className="p-6 space-y-4">
              
              <div className="p-3 bg-gray-100 border border-border rounded-lg flex items-start gap-2 mb-4">
                <Lock className="w-4 h-4 text-secondary mt-0.5" />
                <p className="text-xs text-secondary font-medium">Certain fields like <b>Rent Amount, Discounts, and Agreements</b> are locked and can only be modified by the Owner.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">Full Name</label>
                  <input aria-label="Full Name" required type="text" defaultValue={selectedStudent.name} className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Mobile No.</label>
                  <input aria-label="Mobile No." required type="text" defaultValue={selectedStudent.mobile} className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary">Emergency Contact</label>
                <input aria-label="Emergency Contact" type="text" defaultValue="+91 9998887776 (Father)" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
              </div>

              <div className="grid grid-cols-2 gap-4 opacity-70">
                <div>
                  <label className="text-sm font-bold text-secondary flex items-center gap-1"><Lock className="w-3 h-3"/> Base Rent</label>
                  <input type="text" readOnly defaultValue={`₹ ${selectedStudent.rent}`} className="w-full px-4 py-2 mt-1 bg-gray-100 border rounded-lg cursor-not-allowed" />
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary flex items-center gap-1"><Lock className="w-3 h-3"/> Discount</label>
                  <input type="text" readOnly defaultValue="₹ 0" className="w-full px-4 py-2 mt-1 bg-gray-100 border rounded-lg cursor-not-allowed" />
                </div>
              </div>

              <div className="p-4 border-t border-border/50 bg-gray-50 flex items-center justify-end gap-3 mt-4 -mx-6 -mb-6">
                <button type="button" onClick={() => setEditModalOpen(false)} className="px-4 py-2 font-bold text-secondary hover:text-primary transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
  </>;
}
