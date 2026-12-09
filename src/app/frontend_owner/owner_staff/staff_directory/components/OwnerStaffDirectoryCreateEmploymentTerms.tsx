// RESPONSIBILITY: Renders the OwnerStaffDirectoryCreateEmploymentTerms component. Receives data via props/hooks.

import type { OwnerStaffDirectoryCreateFormProps } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

export type OwnerStaffDirectoryCreateEmploymentTermsProps = OwnerStaffDirectoryCreateFormProps;

export function OwnerStaffDirectoryCreateEmploymentTerms({ formData, setFormData }: OwnerStaffDirectoryCreateEmploymentTermsProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border bg-primary-subtle">
        <h2 className="text-base font-semibold text-text-primary">Employment Terms</h2>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1">
          <label htmlFor="staff-create-salary" className="text-sm font-medium text-secondary">Monthly Salary (₹)</label>
          <input 
            id="staff-create-salary" required type="number" min="0"
            value={formData.salary} onChange={e => setFormData(p => ({...p, salary: e.target.value === '' ? '' : e.target.valueAsNumber}))}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="staff-create-date" className="text-sm font-medium text-secondary">Join Date</label>
          <input 
            id="staff-create-date" required type="date"
            value={formData.joinDate} onChange={e => setFormData(p => ({...p, joinDate: e.target.value}))}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="staff-create-shift" className="text-sm font-medium text-secondary">Working Shift</label>
          <select id="staff-create-shift"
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
        </div>
      </div>
    </div>
  );
}
