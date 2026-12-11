'use client';
import { ArrowRightLeft, X, RefreshCw, CheckCircle2 } from 'lucide-react';
import type { FormEvent } from 'react';
import type { RoomData, SelectedBed, AvailableBed } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
export function ManagerRoomsManagementTransferModal({ transferModalOpen, selectedBed, setTransferModalOpen, targetBedId, setTargetBedId, rooms, allAvailableBeds, transferReason, setTransferReason, handleTransferConfirm }: { transferModalOpen: boolean; selectedBed: SelectedBed | null; setTransferModalOpen: (open: boolean) => void; targetBedId: string; setTargetBedId: (id: string) => void; rooms: RoomData[]; allAvailableBeds: AvailableBed[]; transferReason: string; setTransferReason: (reason: string) => void; handleTransferConfirm: (event: FormEvent) => void }) {
  return <>

      {transferModalOpen && selectedBed && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div role="dialog" aria-label="Student transfer" className="bg-card w-full max-w-lg max-h-[calc(100dvh-2rem)] rounded-2xl shadow-2xl flex flex-col overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 bg-primary-subtle flex items-center justify-between">
              <h3 className="font-black text-primary-text flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-indigo-600" /> Student Transfer Flow
              </h3>
              <button aria-label="Close transfer" onClick={() => setTransferModalOpen(false)} className="text-secondary hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleTransferConfirm} className="p-6 space-y-6">
              
              <div className="flex items-center gap-4 p-4 bg-page border border-border/70 rounded-xl shadow-sm">
                <div className="flex-1 text-center">
                  <p className="text-xs font-bold text-secondary uppercase tracking-wider">Current Bed</p>
                  <p className="font-black text-primary mt-1 text-lg">{selectedBed.bed.bedName}</p>
                  <p className="text-xs text-red-500 font-bold mt-1">Will be Available</p>
                </div>
                <ArrowRightLeft className="w-6 h-6 text-indigo-600 shrink-0" />
                <div className="flex-1 text-center">
                  <p className="text-xs font-bold text-secondary uppercase tracking-wider">New Bed</p>
                  <p className="font-black text-primary mt-1 text-lg">{targetBedId ? rooms.flatMap(r=>r.beds).find(b=>b.id===targetBedId)?.bedName : '?'}</p>
                  <p className="text-xs text-green-500 font-bold mt-1">Will be Occupied</p>
                </div>
              </div>

              <div>
                <label htmlFor="manager-room-transfer-student" className="text-sm font-bold text-secondary">Student</label>
                <input id="manager-room-transfer-student" type="text" readOnly value={selectedBed.bed.student ?? ''} className="w-full px-4 py-2 mt-1 bg-page border border-border rounded-lg text-primary font-bold focus:outline-none" />
              </div>

              <div>
                <label htmlFor="manager-room-transfer-bed" className="text-sm font-bold text-secondary">Select New Available Bed</label>
                <select id="manager-room-transfer-bed" required value={targetBedId} onChange={(e) => setTargetBedId(e.target.value)} className="w-full px-4 py-3 mt-1 border rounded-lg focus:outline-none focus:border-border-focus font-bold text-primary-text">
                  <option value="">-- Select Bed --</option>
                  {allAvailableBeds.map(ab => (
                    <option key={ab.bed.id} value={ab.bed.id}>
                      Room {ab.room} • Bed {ab.bed.bedName} (₹{ab.bed.rent})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="manager-room-transfer-reason" className="text-sm font-bold text-secondary">Reason for Transfer (Mandatory)</label>
                <textarea id="manager-room-transfer-reason" required value={transferReason} onChange={(e) => setTransferReason(e.target.value)} rows={2} placeholder="e.g. Roommate issues, upgrading room..." className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-border-focus resize-none"></textarea>
              </div>

              <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-indigo-900 text-sm">Local Transfer Preview</h4>
                  <p className="text-xs text-indigo-800 mt-1">This preview releases {selectedBed.bed.bedName} and occupies the new bed in this screen only. No permanent transfer or audit record is saved.</p>
                </div>
              </div>

              <div className="p-4 border-t border-border/50 bg-page flex flex-wrap items-center justify-end gap-3 mt-4 -mx-6 -mb-6">
                <button type="button" onClick={() => setTransferModalOpen(false)} className="px-4 py-2 font-bold text-secondary hover:text-primary transition-colors">Cancel</button>
                <button type="submit" disabled={!targetBedId || !transferReason.trim()} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-2 disabled:opacity-50">
                  <CheckCircle2 className="w-4 h-4" /> Confirm Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
  </>;
}
