// RESPONSIBILITY: Renders the SuperadminFeatureFlagsControlsTable component.
import React from 'react';

import type { SuperadminFeatureFlagsControlsTableProps } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/types/superadmin_feature_flags_controls.types';

export const SuperadminFeatureFlagsControlsTable: React.FC<SuperadminFeatureFlagsControlsTableProps> = ({ owners, availableFeatures }) => {
  return (
    <div className="overflow-x-auto">
      <table aria-label="Owner feature entitlement preview" className="w-full text-sm text-left">
        <thead className="bg-card border-b border text-text-secondary text-[12px] uppercase">
          <tr>
            <th scope="col" className="px-6 py-4 font-semibold sticky left-0 bg-card z-10 border-r border-border">Owner</th>
            <th scope="col" className="px-6 py-4 font-semibold text-center">Plan</th>
            {availableFeatures.map(f => (
              <th scope="col" key={f} className="px-6 py-4 font-semibold text-center border-l border">
                {f.replace('_', ' ')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {owners.map(o => (
            <tr key={o.id} className="hover:bg-overlay motion-safe:transition-colors">
              <td className="px-6 py-4 sticky left-0 bg-card z-10 border-r border-border">
                <div className="font-bold text-primary line-clamp-1">{o.businessName}</div>
                <div className="text-[11px] text-text-secondary">{o.id}</div>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="px-2 py-1 bg-page border border rounded text-[11px] font-bold text-text-secondary uppercase">
                  {o.planId}
                </span>
              </td>
              {availableFeatures.map(f => (
                <td key={f} className="px-6 py-4 text-center border-l border">
                  <span className="text-xs text-text-secondary" aria-label={`${o.businessName}: ${f.replaceAll("_"," ")} entitlement unavailable`}>Unavailable</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
