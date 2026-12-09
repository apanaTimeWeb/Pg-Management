// RESPONSIBILITY: Renders the OwnerStaffDirectoryCreateEmploymentTerms component. Receives data via props/hooks.

import type { OwnerStaffDirectoryCreateFormProps } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

export type OwnerStaffDirectoryCreateEmploymentTermsProps = OwnerStaffDirectoryCreateFormProps;

export function OwnerStaffDirectoryCreateEmploymentTerms({ formData, setFormData, fieldErrors }: OwnerStaffDirectoryCreateEmploymentTermsProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border bg-primary-subtle">
        <h2 className="text-base font-semibold text-text-primary">Employment Terms</h2>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1">
          <label htmlFor="staff-create-salary" className="text-sm font-medium text-secondary">Monthly Salary (₹)</label>
          <input 
            id="staff-create-salary" aria-invalid={!!fieldErrors?.salary} aria-describedby={fieldErrors?.salary ? 'staff-create-salary-error' : undefined} required type="number" min="0"
            value={formData.salary} onChange={e => setFormData(p => ({...p, salary: e.target.value === '' ? '' : e.target.valueAsNumber}))}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
          />
          {fieldErrors?.salary && <p id="staff-create-salary-error" className="text-xs text-text-primary mt-1">{fieldErrors.salary}</p>}
        </div>
        <div className="space-y-1">
          <label htmlFor="staff-create-date" className="text-sm font-medium text-secondary">Join Date</label>
          <input 
            id="staff-create-date" aria-invalid={!!fieldErrors?.joinDate} aria-describedby={fieldErrors?.joinDate ? 'staff-create-date-error' : undefined} required type="date"
            value={formData.joinDate} onChange={e => setFormData(p => ({...p, joinDate: e.target.value}))}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
          />
          {fieldErrors?.joinDate && <p id="staff-create-date-error" className="text-xs text-text-primary mt-1">{fieldErrors.joinDate}</p>}
        </div>
        <div className="space-y-1">
          <label htmlFor="staff-create-shift" className="text-sm font-medium text-secondary">Working Shift</label>
          <select id="staff-create-shift" aria-invalid={!!fieldErrors?.shift} aria-describedby={fieldErrors?.shift ? 'staff-create-shift-error' : undefined}
            value={formData.shift} onChange={e => {
              const shift = e.target.value;
              if (shift === 'Morning' || shift === 'Evening' || shift === 'Night' || shift === 'Flexible') setFormData(p => ({ ...p, shift }));
            }}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
          >
            <option value="Morning">Morning</option>
            <option value="Evening">Evening</option>
            <option value="Night">Night</option>
            <option value="Flexible">Flexible</option>
          </select>
          {fieldErrors?.shift && <p id="staff-create-shift-error" className="text-xs text-text-primary mt-1">{fieldErrors.shift}</p>}
        </div>
      </div>
    </div>
  );
}
