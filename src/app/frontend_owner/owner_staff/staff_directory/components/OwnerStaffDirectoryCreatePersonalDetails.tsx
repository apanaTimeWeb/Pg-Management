// RESPONSIBILITY: Renders the OwnerStaffDirectoryCreatePersonalDetails component. Receives data via props/hooks.

import { UserPlus } from 'lucide-react';

import type { OwnerStaffDirectoryCreateFormProps } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';
import { changeOwnerStaffDirectoryRole } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryCreateValidation';

export type OwnerStaffDirectoryCreatePersonalDetailsProps = OwnerStaffDirectoryCreateFormProps;

export function OwnerStaffDirectoryCreatePersonalDetails({ formData, setFormData, fieldErrors }: OwnerStaffDirectoryCreatePersonalDetailsProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border bg-primary-subtle flex items-center gap-2">
        <UserPlus className="w-5 h-5 text-text-primary" />
        <h2 className="text-base font-semibold text-text-primary">Personal Details & Role</h2>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          <label htmlFor="staff-create-name" className="text-sm font-medium text-secondary">Full Name *</label>
          <input 
            id="staff-create-name" aria-invalid={!!fieldErrors?.name} aria-describedby={fieldErrors?.name ? 'staff-create-name-error' : undefined} required type="text" placeholder="e.g. Rahul Kumar"
            value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
          />
          {fieldErrors?.name && <p id="staff-create-name-error" className="text-xs text-text-primary mt-1">{fieldErrors.name}</p>}
        </div>
        <div className="space-y-1">
          <label htmlFor="staff-create-phone" className="text-sm font-medium text-secondary">Phone Number *</label>
          <input 
            id="staff-create-phone" aria-invalid={!!fieldErrors?.phone} aria-describedby={fieldErrors?.phone ? 'staff-create-phone-error' : undefined} required type="tel" placeholder="e.g. +91 9876543210"
            value={formData.phone} onChange={e => setFormData(p => ({...p, phone: e.target.value}))}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
          />
          {fieldErrors?.phone && <p id="staff-create-phone-error" className="text-xs text-text-primary mt-1">{fieldErrors.phone}</p>}
        </div>
        <fieldset aria-invalid={!!fieldErrors?.roleType} aria-describedby={fieldErrors?.roleType ? 'staff-create-role-error' : undefined} className="space-y-1 md:col-span-2 min-w-0">
          <legend className="text-sm font-medium text-secondary">Role Profile *</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-1">
            {([
              { id: 'manager', label: 'Manager' },
              { id: 'cook', label: 'Cook / Chef' }
            ] as const).map(role => (
              <label 
                key={role.id}
                className={`flex items-center gap-3 p-3 rounded-md border cursor-pointer motion-safe:transition-colors ${
                  formData.roleType === role.id 
                    ? 'border-primary bg-primary-subtle' 
                    : 'border-border bg-input hover:border-border'
                }`}
              >
                <input 
                  type="radio" name="roleType" value={role.id}
                  checked={formData.roleType === role.id}
                  onChange={() => setFormData(p => changeOwnerStaffDirectoryRole(p, role.id))}
                  className="accent-primary"
                />
                <span className={`text-sm font-medium ${formData.roleType === role.id ? 'text-text-primary' : 'text-text-primary'}`}>
                  {role.label}
                </span>
              </label>
            ))}
          </div>
        {fieldErrors?.roleType && <p id="staff-create-role-error" className="text-xs text-text-primary mt-1">{fieldErrors.roleType}</p>}
        </fieldset>
      </div>
    </div>
  );
}
