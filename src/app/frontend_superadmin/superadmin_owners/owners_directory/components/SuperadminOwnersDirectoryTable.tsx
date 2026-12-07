// RESPONSIBILITY: Renders the SuperadminOwnersDirectoryTable component.
import React from 'react';
import { Eye, Users } from 'lucide-react';

import { SuperadminOwnersDirectoryLegacyStatusBadge } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryLegacyStatusBadge';
import { superadminOwnersDirectoryFormatCurrency } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/utils/superadmin_owners_directory_currency.utils';
import { Pagination } from '@/components/ui/Pagination';

import { maskSuperadminOwnersDirectoryEmail } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/utils/superadmin_owners_directory_contact.utils';
import type { SuperadminOwnersDirectoryTableProps } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/superadmin_owners_directory.types';

export const SuperadminOwnersDirectoryTable: React.FC<SuperadminOwnersDirectoryTableProps> = ({
  owners,
  loading,
  currentPage,
  totalPages,
  onPageChange,
  onRowClick
}) => {
  return (
    <>
      <div className="overflow-x-auto max-h-[65vh] custom-scrollbar">
        <table className="w-full text-sm text-left">
          <thead className="bg-page text-text-secondary uppercase text-xs sticky top-0 z-10 shadow-sm border-b border-border">
            <tr>
              <th scope="col" className="px-6 py-4 font-semibold">Owner Info</th>
              <th scope="col" className="px-6 py-4 font-semibold">Plan</th>
              <th scope="col" className="px-6 py-4 font-semibold text-center">Portfolio</th>
              <th scope="col" className="px-6 py-4 font-semibold text-right">Collection</th>
              <th scope="col" className="px-6 py-4 font-semibold text-center">Status</th>
              <th scope="col" className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-text-secondary motion-safe:animate-pulse">
                  Loading owners...
                </td>
              </tr>
            ) : owners.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center">
                  <Users className="w-12 h-12 text-text-secondary opacity-50 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-text-primary mb-1">No owners found</h3>
                  <p className="text-text-secondary text-sm">No owners match your current filters.</p>
                </td>
              </tr>
            ) : (
              owners.map((o) => (
                <tr 
                  key={o.id} 
                  onClick={() => onRowClick(o.id)} 
                  className="h-12 even:bg-page hover:bg-primary-subtle motion-safe:transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary truncate max-w-[200px]">{o.name}</div>
                    <div className="text-text-secondary truncate max-w-[200px]">{o.businessName}</div>
                    <div className="text-[11px] text-text-disabled mt-0.5 truncate max-w-[200px]">{maskSuperadminOwnersDirectoryEmail(o.email)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-primary capitalize">{o.planId}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="font-medium text-primary">{o.propertiesCount} PGs</div>
                    <div className="text-text-secondary text-[12px]">{o.bedsCount} Beds ({o.occupancy}% full)</div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-success">
                    {superadminOwnersDirectoryFormatCurrency(o.collectionThisMonth)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <SuperadminOwnersDirectoryLegacyStatusBadge status={o.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="motion-safe:transition-opacity">
                      <button 
                        className="min-h-[44px] min-w-[44px] p-2 text-text-secondary hover:text-danger hover:bg-danger-bg rounded-md motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
                        type="button"
                        aria-label={`View owner ${o.name}`}
                        title="View owner"
                        onClick={(e) => { e.stopPropagation(); onRowClick(o.id); }}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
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
