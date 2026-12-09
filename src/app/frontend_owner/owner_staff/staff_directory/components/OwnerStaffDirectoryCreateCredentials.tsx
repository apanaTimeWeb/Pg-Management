'use client';

import { useState, type Dispatch, type SetStateAction } from 'react';
import type { OwnerStaffDirectoryFieldErrors } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';
import { Eye, EyeOff } from 'lucide-react';

export interface OwnerStaffDirectoryCreateCredentialsProps<T extends { email: string; password: string }> {
  formData: T;
  setFormData: Dispatch<SetStateAction<T>>;
  fieldErrors?: OwnerStaffDirectoryFieldErrors;
}

export function OwnerStaffDirectoryCreateCredentials<T extends { email: string; password: string }>({ formData, setFormData, fieldErrors }: OwnerStaffDirectoryCreateCredentialsProps<T>) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border bg-primary-subtle">
        <h2 className="text-base font-semibold text-text-primary">Login Credentials</h2>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          <label htmlFor="staff-create-email" className="text-sm font-medium text-secondary">Login Email *</label>
          <input
            id="staff-create-email" aria-invalid={!!fieldErrors?.email} aria-describedby={fieldErrors?.email ? 'staff-create-email-error' : undefined} required type="email" placeholder="e.g. staff@example.test"
            value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
          />
          {fieldErrors?.email && <p id="staff-create-email-error" className="text-xs text-text-primary mt-1">{fieldErrors.email}</p>}
        </div>
        <div className="space-y-1">
          <label htmlFor="staff-create-password" className="text-sm font-medium text-secondary">Temporary Password *</label>
          <div className="relative">
            <input
              id="staff-create-password" aria-invalid={!!fieldErrors?.password} aria-describedby={fieldErrors?.password ? 'staff-create-password-error' : undefined} required type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="At least 6 characters" minLength={6}
              value={formData.password} onChange={e => setFormData(p => ({ ...p, password: e.target.value }))}
              className="w-full bg-input border border-border rounded-md pl-3 pr-10 py-2 text-sm text-text-primary focus:border-border-focus focus-visible:outline-2 focus-visible:outline-border-focus"
            />
            <button type="button" aria-label={showPassword ? 'Hide temporary password' : 'Show temporary password'} aria-pressed={showPassword}
              onClick={() => setShowPassword(value => !value)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-secondary hover:text-text-primary">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {fieldErrors?.password && <p id="staff-create-password-error" className="text-xs text-text-primary mt-1">{fieldErrors.password}</p>}
          <p className="text-xs text-secondary mt-1">A password change is required by the demo account's first-login flag.</p>
        </div>
      </div>
    </div>
  );
}
