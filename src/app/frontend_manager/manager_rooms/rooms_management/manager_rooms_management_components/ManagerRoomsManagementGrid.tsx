'use client';
import { Bed, MapPin, User, IndianRupee } from 'lucide-react';
import type { RoomData, SelectedBed } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_types/ManagerRoomsManagementTypes';
import { getStatusColor } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_utils/ManagerRoomsManagementUtils';
export function ManagerRoomsManagementGrid({ rooms, allRooms, setSelectedBed }: { rooms: RoomData[]; allRooms: RoomData[]; setSelectedBed: (bed: SelectedBed) => void }) {
  if (!rooms.length) return <div className="p-8 text-center text-text-secondary">No rooms match your criteria.</div>;
  return (
        <div className="flex-1 overflow-y-auto p-6 bg-page/30">
          
          <div className="space-y-8">
            {rooms.map(room => (
              
              <div key={room.id} className="bg-card p-5 rounded-2xl border border-border shadow-sm">
                
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/50">
                  <div className="flex items-center gap-4">
                    <h3 className="text-xl font-black text-primary flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-indigo-500"/> Room {room.roomNumber}
                    </h3>
                    <span className="text-xs font-bold text-secondary bg-page px-2 py-1 rounded">{room.roomType}</span>
                    <span className="text-xs font-bold text-secondary bg-page px-2 py-1 rounded">{room.building} - {room.floor}</span>
                  </div>
                  <div className="text-sm font-bold text-secondary">
                    {allRooms.find(item => item.id === room.id)?.beds.filter(b => b.status === 'Occupied').length ?? 0} / {room.capacity} Occupied
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {room.beds.map(bed => (
                    <div 
                      key={bed.id}
                      role="button" tabIndex={0} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelectedBed({room, bed}); } }} onClick={() => setSelectedBed({room, bed})}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-md focus-visible:ring-2 focus-visible:ring-border-focus ${
                        bed.status === 'Available' ? 'bg-green-50/30 border-green-200 hover:border-green-400' :
                        bed.status === 'Occupied' ? 'bg-purple-50/30 border-purple-200 hover:border-purple-400' :
                        bed.status === 'Reserved' ? 'bg-blue-50/30 border-blue-200 hover:border-blue-400' :
                        'bg-gray-50/30 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <Bed className={`w-4 h-4 ${bed.status === 'Available' ? 'text-green-600' : 'text-gray-500'}`} />
                          <span className="font-black text-primary">{bed.bedName}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border ${getStatusColor(bed.status)}`}>
                          {bed.status}
                        </span>
                      </div>

                      {bed.status === 'Occupied' || bed.status === 'Reserved' ? (
                        <div className="space-y-1 mt-4">
                          <p className="text-xs font-bold text-secondary flex items-center gap-1.5"><User className="w-3.5 h-3.5"/> {bed.student}</p>
                          {bed.studentId && <p className="text-[10px] text-gray-500 ml-5">{bed.studentId}</p>}
                        </div>
                      ) : (
                        <div className="space-y-1 mt-4">
                          <p className="text-xs font-bold text-secondary flex items-center gap-1.5"><IndianRupee className="w-3.5 h-3.5"/> ₹{bed.rent} / month</p>
                          <p className="text-[10px] text-gray-400 ml-5">Standard Rate</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

              </div>

            ))}
          </div>
        </div>
  );
}
