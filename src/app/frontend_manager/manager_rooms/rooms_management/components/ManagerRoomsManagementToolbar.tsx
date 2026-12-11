'use client';
import { Search } from 'lucide-react';
export function ManagerRoomsManagementToolbar({ floors, filterFloor, setFilterFloor, searchTerm, setSearchTerm }: { floors: string[]; filterFloor: string; setFilterFloor: (floor: string) => void; searchTerm: string; setSearchTerm: (search: string) => void }) {
  return (

        <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page/30 shrink-0">
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1 sm:pb-0">
            {floors.map(floor => (
              <button 
                key={floor}
                onClick={() => setFilterFloor(floor)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                  filterFloor === floor 
                    ? 'bg-indigo-600 text-white border-indigo-600' 
                    : 'bg-card text-secondary border-border/60 hover:border-indigo-300'
                }`}
              >
                {floor}
              </button>
            ))}
          </div>
          
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
            <input 
              type="text" 
              aria-label="Search room or student" placeholder="Search room or student..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
  );
}
