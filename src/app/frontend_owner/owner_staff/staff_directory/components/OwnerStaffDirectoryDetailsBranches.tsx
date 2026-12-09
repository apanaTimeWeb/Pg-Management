import { Building2 } from 'lucide-react';

/** Existing staff details branches presentation; no mutations. */
export function OwnerStaffDirectoryDetailsBranches({ assignedProps }: { assignedProps: { id: string; name: string }[] }) {
  return (
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm flex flex-col">
            <h3 className="text-[16px] font-semibold text-primary mb-5 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              Assigned Branches
            </h3>
            
            <div className="flex-1">
              {assignedProps.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center p-8 bg-page rounded-md border border-dashed border-border">
                  <Building2 className="w-8 h-8 text-secondary opacity-50 mb-3" />
                  <p className="text-[14px] font-medium text-secondary">No properties assigned yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {assignedProps.map(prop => (
                    <div key={prop.id} className="p-3 bg-page border border-border rounded-md flex items-start gap-3 hover:border-primary motion-safe:transition-colors motion-safe:duration-200">
                      <div className="w-8 h-8 rounded-sm bg-primary-subtle flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4 text-primary" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-[14px] font-bold text-primary truncate" title={prop.name}>{prop.name}</p>
                        <p className="text-[11px] font-medium text-secondary uppercase mt-0.5">Branch Access</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
  );
}
