// RESPONSIBILITY: Renders the OwnerStaffDirectoryCreateManagerPermissions component. Receives data via props/hooks.

import type { OwnerStaffDirectoryCreateForm, OwnerStaffDirectoryPermissionKey } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

export interface OwnerStaffDirectoryCreateManagerPermissionsProps {
  formData: OwnerStaffDirectoryCreateForm;
  handlePermissionToggle: (key: OwnerStaffDirectoryPermissionKey) => void;
}

export function OwnerStaffDirectoryCreateManagerPermissions({ formData, handlePermissionToggle }: OwnerStaffDirectoryCreateManagerPermissionsProps) {
  if (formData.roleType !== 'manager') return null;

  return (
    <div className="bg-card border border-primary rounded-lg overflow-hidden shadow-sm">
      <div className="p-4 border-b border-border bg-primary-subtle">
        <h2 className="text-base font-semibold text-text-primary">Manager Permissions</h2>
        <p className="text-xs text-secondary mt-0.5">Select demo manager permission flags. Server enforcement is not verified.</p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {([
            { key: 'canEditRent', label: 'Edit Rent Amounts', desc: 'Allow manager to modify monthly rent during check-in.' },
            { key: 'canCollectCash', label: 'Collect Cash Payments', desc: 'Allow manager to log manual cash/UPI receipts.' },
            { key: 'canAddExpense', label: 'Add Expenses', desc: 'Allow manager to record property maintenance expenses.' },
            { key: 'canOnboardStudent', label: 'Onboard Students', desc: 'Allow manager to add new students to the system.' },
            { key: 'canBroadcast', label: 'Send Broadcasts', desc: 'Allow manager to send announcements to all students.' }
          ] as const).map(perm => (
            <label key={perm.key} className="flex items-start gap-3 p-3 rounded-lg border border-border bg-page cursor-pointer hover:border-border motion-safe:transition-colors">
              <input 
                type="checkbox"
                className="mt-1 accent-primary w-4 h-4 shrink-0"
                checked={formData.permissions[perm.key]}
                onChange={() => handlePermissionToggle(perm.key)}
              />
              <div>
                <div className="font-semibold text-sm text-text-primary">{perm.label}</div>
                <div className="text-xs text-secondary mt-0.5">{perm.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
