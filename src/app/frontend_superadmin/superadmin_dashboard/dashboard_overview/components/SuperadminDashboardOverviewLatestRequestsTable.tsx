// RESPONSIBILITY: Renders the SuperadminDashboardOverviewLatestRequestsTable component.
import React from 'react';
import Link from 'next/link';
import { SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config';
import { ArrowUpRight } from 'lucide-react';

import type { SuperadminDashboardOverviewLatestRequestsTableProps } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/types/superadmin_dashboard_overview.types';

export const SuperadminDashboardOverviewLatestRequestsTable: React.FC<SuperadminDashboardOverviewLatestRequestsTableProps> = ({ requests }) => {
  return (
    <div className="bg-card border border rounded-lg shadow-sm overflow-hidden flex flex-col">
      <div className="p-4 border-b border flex justify-between items-center">
        <h3 className="font-semibold text-text-primary">Latest Owner Requests</h3>
        <Link href={SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.ownerRequests} className="text-sm text-primary hover:underline flex items-center focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          View All <ArrowUpRight className="w-4 h-4 ml-1"/>
        </Link>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-left">
          <thead className="bg-primary-subtle text-text-secondary uppercase text-xs">
            <tr>
              <th scope="col" className="px-4 py-3">Name</th>
              <th scope="col" className="px-4 py-3">Business</th>
              <th scope="col" className="px-4 py-3">City</th>
              <th scope="col" className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {requests.map((r) => (
              <tr key={r.id} className="h-12 even:bg-page hover:bg-primary-subtle motion-safe:transition-colors">
                <td className="px-4 py-3 font-medium text-text-primary">{r.name}</td>
                <td className="px-4 py-3 text-text-secondary">{r.businessName}</td>
                <td className="px-4 py-3 text-text-secondary">{r.city}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${r.status === 'Pending' ? 'bg-warning-bg text-warning border border-warning' : r.status === 'Hold' ? 'bg-info-bg text-info border border-info' : r.status === 'Rejected' ? 'bg-danger-bg text-danger border border-danger' : 'bg-success-bg text-success border border-success'}`}>
                    {r.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-text-secondary h-12">No requests found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
