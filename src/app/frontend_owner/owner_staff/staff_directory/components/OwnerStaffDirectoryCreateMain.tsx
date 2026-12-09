// @ts-nocheck
'use client';

// RESPONSIBILITY: Renders the OwnerStaffDirectoryCreateMain component. Receives data via props/hooks.

import { useEffect, useState } from 'react';

import { teamApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';

;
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

import type { StaffRoleType } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';

export function OwnerStaffDirectoryCreateMain() {
  const ownerId = useOwnerStaffDirectoryActiveOwner();
  const { properties } = useOwnerPropertyContext();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successData, setSuccessData] = useState<{ ownerId: string, email: string, password: string, loginUrl: string } | null>(null);
  const [formOwnerId, setFormOwnerId] = useState(ownerId);

  const initialForm = () => ({
    name: '',
    email: '',
    phone: '',
    password: '',
    roleType: 'manager' as StaffRoleType,
    assignedPropertyIds: [] as string[],
    salary: 15000,
    joinDate: new Date().toISOString().split('T')[0],
    shift: 'Flexible' as 'Morning' | 'Evening' | 'Night' | 'Flexible',
    permissions: {
      canEditRent: false,
      canAddExpense: false,
      canOnboardStudent: false,
      canBroadcast: false,
      canCollectCash: false
    }
  });

  const [formData, setFormData] = useState(initialForm);
  useEffect(() => {
    setFormData(initialForm());
    setSuccessData(null);
    setError('');
    setFormOwnerId(ownerId);
  }, [ownerId]);

  const handlePropertyToggle = (propId: string) => {
    setFormData(prev => {
      const isSelected = prev.assignedPropertyIds.includes(propId);
      if (isSelected) {
        return { ...prev, assignedPropertyIds: prev.assignedPropertyIds.filter(id => id !== propId) };
      } else {
        return { ...prev, assignedPropertyIds: [...prev.assignedPropertyIds, propId] };
      }
    });
  };

  const handlePermissionToggle = (key: any) => {
    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
// @ts-expect-error
        [key]: !prev.permissions[key]
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerId || formOwnerId !== ownerId) { setError('Owner access required.'); return; }
    setError('');

    if ((formData as any).assignedPropertyIds.length === 0) {
      setError('Please assign at least one property to this staff member.');
      return;
    }

    setSubmitting(true);
    try {
      teamApi.createTeamMember({...formData, joinDate: formData.joinDate || ''}, ownerId);
      
      const loginUrl = (formData as any).roleType === 'manager' ? OWNER_STAFF_DIRECTORY_ROUTES.managerLogin : OWNER_STAFF_DIRECTORY_ROUTES.staffLogin;
      setSuccessData({
        ownerId,
        email: (formData as any).email,
        password: (formData as any).password,
        loginUrl
      });
      setFormData(prev => ({ ...prev, password: '' }));

    } catch (err: any) {
      setError((err as any).message || 'Failed to create team member.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!ownerId || formOwnerId !== ownerId) {
    return <p className="p-6 text-secondary">Owner access required.</p>;
  }
  if (successData?.ownerId === ownerId) {
    return <OwnerStaffDirectoryCreateSuccess successData={successData} />;
  }

  return (
    <div className="w-full space-y-6 pb-20">
      <div className="flex items-center gap-4 mb-2">
        <Link href={OWNER_STAFF_DIRECTORY_ROUTES.team} className="p-2 hover:bg-card rounded-full motion-safe:transition-colors text-secondary hover:text-primary">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-[22px] font-bold text-primary">Onboard New Team Member</h1>
          <p className="text-sm text-secondary">Create a profile for a manager or staff member and generate their login.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-danger-bg border border-danger text-danger rounded-md flex items-center gap-3 text-sm font-medium">
          <AlertCircle className="w-5 h-5 shrink-0" />
          {error}
        </div>
      )}

      <p role="note" className="p-4 bg-card border border-border rounded-md text-sm text-secondary">
        Demo only: accounts and passwords are stored in this browser. A verified server provisioning service is unavailable. Use synthetic data and never enter real staff credentials.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <OwnerStaffDirectoryCreatePersonalDetails formData={formData} setFormData={setFormData} />
        <OwnerStaffDirectoryCreatePropertyAssignment properties={properties.filter(p => p.ownerId === ownerId)} formData={formData} handlePropertyToggle={handlePropertyToggle} />
        <OwnerStaffDirectoryCreateCredentials formData={formData} setFormData={setFormData} />
        <OwnerStaffDirectoryCreateEmploymentTerms formData={formData} setFormData={setFormData} />
        <OwnerStaffDirectoryCreateManagerPermissions formData={formData} handlePermissionToggle={handlePermissionToggle} />

        <div className="pt-4 flex justify-end gap-4">
          <Link 
            href={OWNER_STAFF_DIRECTORY_ROUTES.team}
            className="px-6 py-2.5 text-sm font-medium text-secondary hover:text-primary motion-safe:transition-colors"
          >
            Cancel
          </Link>
          <button 
            type="submit"
            disabled={submitting}
            className="bg-primary text-white px-8 py-2.5 rounded-md font-bold hover:bg-primary-hover motion-safe:transition-colors disabled:opacity-50 text-sm"
          >
            {submitting ? 'Creating...' : 'Create Team Member'}
          </button>
        </div>
      </form>
    </div>
  );
}
