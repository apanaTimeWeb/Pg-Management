// RESPONSIBILITY: Renders the SuperadminTicketsHelpdeskTable component.
import React from 'react';
import { Search } from 'lucide-react';

import { SuperadminTicketsHelpdeskLegacyStatusBadge } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskLegacyStatusBadge';
import { Pagination } from '@/components/ui/Pagination';
import { type SuperadminTicketsHelpdeskTableProps, type SuperadminTicketsHelpdeskTicket } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/superadmin_tickets_helpdesk.types';

const PriorityBadge = ({ p }: { p: string }) => {
  const color = p === 'High' ? 'text-danger' : p === 'Medium' ? 'text-warning' : 'text-success';
  return <span className={`text-[12px] font-medium ${color}`}>{p}</span>;
};

export const SuperadminTicketsHelpdeskTable: React.FC<SuperadminTicketsHelpdeskTableProps> = ({
  tickets,
  owners,
  loading,
  search,
  setSearch,
  currentPage,
  totalPages,
  onPageChange,
  onStatusChange
}) => {
  return (
    <>
      <div className="p-4 border-b border-border flex justify-between items-center bg-card">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-text-secondary" />
          <input 
            type="text" 
            aria-label="Search tickets" placeholder="Search tickets..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-input border border pl-9 pr-4 py-2 rounded-md text-sm text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
          />
        </div>
      </div>

      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-page text-text-secondary uppercase text-xs sticky top-0 z-10 shadow-sm border-b border-border">
            <tr>
              <th scope="col" className="px-6 py-4 font-semibold">Issue</th>
              <th scope="col" className="px-6 py-4 font-semibold">Owner</th>
              <th scope="col" className="px-6 py-4 font-semibold text-center">Priority</th>
              <th scope="col" className="px-6 py-4 font-semibold text-center">Date</th>
              <th scope="col" className="px-6 py-4 font-semibold text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-text-secondary motion-safe:animate-pulse">
                  Loading tickets...
                </td>
              </tr>
            ) : tickets.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-text-secondary">
                  No tickets found.
                </td>
              </tr>
            ) : (
              tickets.map((t: SuperadminTicketsHelpdeskTicket) => {
                const owner = owners.find(o => o.id === t.ownerId);
                return (
                  <tr key={t.id} className="h-12 even:bg-page hover:bg-[var(--primary-subtle)] motion-safe:transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-text-primary">{t.title}</div>
                      <div className="text-[11px] text-text-secondary truncate max-w-[250px]">{t.description}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-primary">{owner?.name || 'Unknown'}</div>
                      <div className="text-[11px] text-text-disabled">{owner?.businessName}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <PriorityBadge p={t.priority} />
                    </td>
                    <td className="px-6 py-4 text-center text-[12px] text-text-secondary">
                      {new Date(t.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col items-end gap-2">
                        <SuperadminTicketsHelpdeskLegacyStatusBadge status={t.status} />
                        <select 
                          aria-label={`Status for ${t.title}`}
                          value={t.status}
                          onChange={(e) => { const value = e.target.value; if (value === 'Open' || value === 'In Progress' || value === 'Resolved') onStatusChange(t.id, value); }}
                          className="bg-transparent border border text-[11px] text-text-primary rounded-md px-1 py-0.5 focus:outline-none focus:border-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                        >
                          <option value="Open" className="text-primary bg-card">Open</option>
                          <option value="In Progress" className="text-primary bg-card">In Progress</option>
                          <option value="Resolved" className="text-primary bg-card">Resolved</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={onPageChange} 
        />
      )}
    </>
  );
};
