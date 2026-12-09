import { Building2 } from 'lucide-react';
import { displayValue } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryDisplay';

/** Existing staff details branches presentation; no mutations. */
export function OwnerStaffDirectoryDetailsBranches({ assignedProps }: { assignedProps: { id: string; name: string }[] }) {
  return (
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm flex flex-col">
            <h3 className="text-base font-semibold text-text-primary mb-5 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-text-primary" />
              Assigned Branches
            </h3>
            
            <div className="flex-1">
              {assignedProps.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center p-8 bg-page rounded-md border border-dashed border-border">
                  <Building2 className="w-8 h-8 text-secondary mb-3" />
                  <p role="status" className="text-sm font-medium text-secondary">No properties assigned yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {assignedProps.map(prop => (
                    <div key={prop.id} className="p-3 bg-page border border-border rounded-md flex items-start gap-3 hover:border-primary motion-safe:transition-colors motion-safe:duration-200">
                      <div className="w-8 h-8 rounded-sm bg-primary-subtle flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4 text-text-primary" />
                      </div>
                      <div className="min-w-0 break-words">
                        <p className="text-sm font-bold text-text-primary" title={displayValue(prop.name)}>{displayValue(prop.name)}</p>
                        <p className="text-xs font-medium text-secondary uppercase mt-0.5">Branch Access</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
  );
}
