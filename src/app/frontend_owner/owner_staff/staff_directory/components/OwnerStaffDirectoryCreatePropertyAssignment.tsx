// RESPONSIBILITY: Renders the OwnerStaffDirectoryCreatePropertyAssignment component. Receives data via props/hooks.

import type { OwnerStaffDirectoryCreateForm, OwnerStaffDirectoryPropertyOption } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

export interface OwnerStaffDirectoryCreatePropertyAssignmentProps {
  properties: OwnerStaffDirectoryPropertyOption[];
  formData: OwnerStaffDirectoryCreateForm;
  handlePropertyToggle: (propId: string) => void;
}

export function OwnerStaffDirectoryCreatePropertyAssignment({ properties, formData, handlePropertyToggle }: OwnerStaffDirectoryCreatePropertyAssignmentProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border bg-primary-subtle">
        <h2 className="text-base font-semibold text-text-primary">Property Assignment</h2>
        <p className="text-xs text-secondary mt-0.5">Select local demo property assignments for this staff member.</p>
      </div>
      <div className="p-6">
        {properties.length === 0 ? (
          <p role="status" className="text-sm text-text-primary">You have no properties. Please create a property first.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {properties.map(prop => (
              <label key={prop.id} className={`flex items-start gap-3 p-4 rounded-md border cursor-pointer motion-safe:transition-colors ${
                formData.assignedPropertyIds.includes(prop.id)
                  ? 'border-primary bg-primary-subtle'
                  : 'border-border bg-input hover:border-border'
              }`}>
                <input 
                  type="checkbox"
                  className="mt-1 accent-primary w-4 h-4 shrink-0"
                  checked={formData.assignedPropertyIds.includes(prop.id)}
                  onChange={() => handlePropertyToggle(prop.id)}
                />
                <div className="min-w-0 break-words">
                  <div className={`font-semibold text-sm ${formData.assignedPropertyIds.includes(prop.id) ? 'text-text-primary' : 'text-text-primary'}`}>
                    {prop.name}
                  </div>
                  <div className="text-xs text-secondary mt-1">{prop.address}</div>
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
