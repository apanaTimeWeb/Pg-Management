'use client';

import { Search, Filter } from 'lucide-react';

interface ToolbarProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  filterModule: string;
  setFilterModule: (value: string) => void;
}

export function ManagerDashboardActivityHistoryToolbar({ searchTerm, setSearchTerm, filterModule, setFilterModule }: ToolbarProps) {
  return (
        <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page/30">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
            <input aria-label="Search by action, target or details..." 
              type="text" 
              placeholder="Search by action, target or details..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-input border border-border rounded-xl text-sm font-medium focus:outline-none focus:border-indigo-500 text-primary transition-colors"
            />
          </div>
          <div className="flex items-center gap-3">
            <select 
              value={filterModule}
              onChange={(e) => setFilterModule(e.target.value)}
              className="px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-bold text-secondary hover:text-primary focus:outline-none transition-colors appearance-none pr-8 cursor-pointer relative"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'currentColor\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1rem' }}
            >
              <option value="All">All Modules</option>
              <option value="Leave / Outing">Leave / Outing</option>
              <option value="Attendance">Attendance</option>
              <option value="Complaints">Complaints</option>
              <option value="Visitors">Visitors</option>
              <option value="Check-in / Check-out">Check-in / Check-out</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-bold text-secondary hover:text-primary hover:bg-page transition-colors">
              <Filter className="w-4 h-4" /> Filters
            </button>
          </div>
        </div>
  );
}
