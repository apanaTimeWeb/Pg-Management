'use client';
import { Bed, X, Wrench, Lock, ArrowRightLeft, LogOut, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import type { SelectedBed, BedAction } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
import { getStatusColor } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_utils/ManagerRoomsManagementUtils';
export function ManagerRoomsManagementBedActions({ selectedBed, transferModalOpen, setSelectedBed, handleBedAction }: { selectedBed: SelectedBed | null; transferModalOpen: boolean; setSelectedBed: (bed: SelectedBed | null) => void; handleBedAction: (action: BedAction) => void }) {
  return <>

      {selectedBed && !transferModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center sm:justify-end bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-card w-full sm:w-96 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            
            <div className="p-6 border-b border-border/50 bg-page/80 flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-black text-primary flex items-center gap-2 text-xl">
                  <Bed className="w-6 h-6 text-indigo-600" /> Bed {selectedBed.bed.bedName}
                </h3>
                <p className="text-sm font-bold text-secondary mt-1">Room {selectedBed.room.roomNumber}</p>
              </div>
              <button aria-label="Close bed actions" onClick={() => setSelectedBed(null)} className="text-secondary hover:text-red-500 p-2 bg-card rounded-full border border-border">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-secondary">Current Status:</span>
                <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider border ${getStatusColor(selectedBed.bed.status)}`}>
                  {selectedBed.bed.status}
                </span>
              </div>

              {selectedBed.bed.student && (
                <div className="p-4 bg-page border border-border rounded-xl">
                  <p className="text-xs font-bold text-secondary uppercase tracking-wider">Occupant</p>
                  <p className="font-black text-primary mt-1 text-lg">{selectedBed.bed.student}</p>
                  <p className="text-xs font-bold text-secondary mt-1">{selectedBed.bed.studentId || 'New Admission'}</p>
                </div>
              )}

              <div className="space-y-3 pt-4 border-t border-border/50">
                <h4 className="font-bold text-primary flex items-center gap-2 mb-4"><Wrench className="w-4 h-4 text-indigo-600"/> Manager Actions</h4>

                {selectedBed.bed.status === 'Available' && (
                  <>
                    <button onClick={() => handleBedAction('maintenance')} className="w-full py-3 bg-card border border-orange-200 dark:border-orange-900/30 text-orange-600 hover:bg-page rounded-xl text-sm font-bold shadow-sm transition-all flex items-center gap-2">
                      <Wrench className="w-4 h-4" /> Mark for Maintenance
                    </button>
                    <button onClick={() => handleBedAction('blocked')} className="w-full py-3 bg-card border border-border text-secondary hover:bg-page rounded-xl text-sm font-bold shadow-sm transition-all flex items-center gap-2">
                      <Lock className="w-4 h-4" /> Block Bed (Owner Request)
                    </button>
                  </>
                )}

                {selectedBed.bed.status === 'Occupied' && (
                  <>
                    <button onClick={() => handleBedAction('transfer')} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2">
                      <ArrowRightLeft className="w-4 h-4" /> Transfer Student
                    </button>
                    <button onClick={() => toast.info('Please use the Check-Out flow to release a bed properly.', { id: 'manager-rooms-checkout' })} className="w-full py-3 bg-card border border-red-200 dark:border-red-900/30 text-red-600 hover:bg-page rounded-xl text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2">
                      <LogOut className="w-4 h-4" /> Initiate Check-Out
                    </button>
                  </>
                )}

                {(selectedBed.bed.status === 'Maintenance' || selectedBed.bed.status === 'Blocked') && (
                  <button onClick={() => handleBedAction('available')} className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Mark as Available
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
  </>;
}
