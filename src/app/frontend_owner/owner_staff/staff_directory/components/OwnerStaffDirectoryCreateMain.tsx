'use client';

// RESPONSIBILITY: Renders the OwnerStaffDirectoryCreateMain component. Receives data via props/hooks.

import { useOwnerStaffDirectoryUnsavedChangesGuard } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryUnsavedChangesGuard';
import { useOwnerStaffDirectoryCreate } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryCreate';
import { useOwnerStaffDirectoryActiveOwner } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryActiveOwner';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';

import { ArrowLeft, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';

import { OwnerStaffDirectoryCreateSuccess } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryCreateSuccess';
import { OwnerStaffDirectoryCreatePersonalDetails } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryCreatePersonalDetails';
import { OwnerStaffDirectoryCreatePropertyAssignment } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryCreatePropertyAssignment';
import { OwnerStaffDirectoryCreateCredentials } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryCreateCredentials';
import { OwnerStaffDirectoryCreateEmploymentTerms } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryCreateEmploymentTerms';
import { OwnerStaffDirectoryCreateManagerPermissions } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryCreateManagerPermissions';

export function OwnerStaffDirectoryCreateMain() {
  const ownerId = useOwnerStaffDirectoryActiveOwner();
  const { properties } = useOwnerPropertyContext();

  const { formData, setFormData, canRender, ownedProperties, successData, submitting, error, fieldErrors, isDirty, handleInvalid,
    handlePropertyToggle, handlePermissionToggle, handleSubmit } = useOwnerStaffDirectoryCreate(ownerId, properties);

  useOwnerStaffDirectoryUnsavedChangesGuard(isDirty);

  if (!canRender) {
    return <p className="p-6 text-secondary">Owner access required.</p>;
  }
  if (successData) {
    return <OwnerStaffDirectoryCreateSuccess successData={successData} />;
  }

  return (
    <div className="w-full space-y-6 pb-20">
      <div className="flex items-center gap-4 mb-2">
        <Link aria-label="Back to Team Directory" href={OWNER_STAFF_DIRECTORY_ROUTES.team} className="p-2 hover:bg-card rounded-full motion-safe:transition-colors text-secondary hover:text-text-primary">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-[22px] font-bold text-text-primary">Onboard New Team Member</h1>
          <p className="text-sm text-secondary">Create a local demo staff profile and temporary credential handoff.</p>
        </div>
      </div>

      {error && (
        <div role="alert" className="p-4 bg-danger-bg border border-danger text-text-primary rounded-md flex items-center gap-3 text-sm font-medium">
          <AlertCircle className="w-5 h-5 shrink-0" />
          {error}
        </div>
      )}

      <p role="note" className="p-4 bg-card border border-border rounded-md text-sm text-secondary">
        Demo only: accounts and passwords are stored in this browser. A verified server provisioning service is unavailable. Use synthetic data and never enter real staff credentials.
      </p>

      <form onSubmit={handleSubmit} onInvalid={handleInvalid} className="space-y-6">
        <OwnerStaffDirectoryCreatePersonalDetails formData={formData} setFormData={setFormData} fieldErrors={fieldErrors} />
        <OwnerStaffDirectoryCreatePropertyAssignment properties={ownedProperties} formData={formData} handlePropertyToggle={handlePropertyToggle} fieldErrors={fieldErrors} />
        <OwnerStaffDirectoryCreateCredentials formData={formData} setFormData={setFormData} fieldErrors={fieldErrors} />
        <OwnerStaffDirectoryCreateEmploymentTerms formData={formData} setFormData={setFormData} fieldErrors={fieldErrors} />
        <OwnerStaffDirectoryCreateManagerPermissions formData={formData} handlePermissionToggle={handlePermissionToggle} />

        <div className="pt-4 flex flex-wrap justify-end gap-4">
          <Link 
            href={OWNER_STAFF_DIRECTORY_ROUTES.team}
            className="px-6 py-2.5 text-sm font-medium text-secondary hover:text-text-primary motion-safe:transition-colors"
          >
            Cancel
          </Link>
          <button 
            type="submit"
            disabled={submitting} aria-busy={submitting}
            className="bg-primary-subtle border border-primary text-text-primary min-w-[12rem] px-8 py-2.5 rounded-md font-bold hover:bg-overlay motion-safe:transition-colors disabled:opacity-50 text-sm"
          >
            {submitting ? 'Creating...' : 'Create Team Member'}
          </button>
        </div>
      </form>
    </div>
  );
}
