'use client';

import { Filter } from 'lucide-react';

export function OwnerComplaintsTicketsOversightFilters({ count, filterStatus, setFilterStatus, filterPriority, setFilterPriority }: {
  count: number;
  filterStatus: string;
  setFilterStatus: (value: string) => void;
  filterPriority: string;
  setFilterPriority: (value: string) => void;
}) {
  return (
        <div className="p-4 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-primary flex items-center gap-2">
            <Filter className="w-4 h-4 text-secondary" /> All Complaints ({count})
          </h2>
          <div className="flex gap-2 flex-wrap">
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="bg-input border border-border text-primary text-sm rounded-md px-3 py-1.5 outline-none focus:border-primary">
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
            <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)}
              className="bg-input border border-border text-primary text-sm rounded-md px-3 py-1.5 outline-none focus:border-primary">
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
  );
}
