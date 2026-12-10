import { Building2 } from 'lucide-react';
import type { Property } from '@/app/frontend_owner/owner_lib/owner_api/owner_properties/OwnerTypes';

/** Read-only property context display; retain truthy fallbacks. */
export function OwnerSettingsConfigurationPropertySnapshot({ property }: { property: Property | undefined }) {
  return (
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-secondary" /> Property Snapshot
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-sm font-medium text-secondary">Name</span>
                <span className="text-sm font-bold text-primary">{property?.name || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-sm font-medium text-secondary">Type</span>
                <span className="text-sm font-bold text-primary capitalize">{property?.type || 'Mixed'} PG</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-sm font-medium text-secondary">Location</span>
                <span className="text-sm font-bold text-primary">{property?.city || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-sm font-medium text-secondary">Total Beds</span>
                <span className="text-sm font-bold text-primary">{property?.bedsPlanned || 0}</span>
              </div>
            </div>
          </div>
  );
}
