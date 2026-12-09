'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ownerStaffDirectoryHost } from '@/app/frontend_owner/owner_staff/staff_directory/api/owner_staff_directory.host';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';
import { initialOwnerStaffDirectoryForm, isOwnerStaffDirectoryFormDirty, validateOwnerStaffDirectoryCreate } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryCreateValidation';
import type { OwnerStaffDirectoryCreateSuccessData, OwnerStaffDirectoryPermissionKey, OwnerStaffDirectoryPropertyOption } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

export function useOwnerStaffDirectoryCreate(ownerId: string | null, properties: readonly OwnerStaffDirectoryPropertyOption[]) {
  const [formData, setFormData] = useState(initialOwnerStaffDirectoryForm);
  const initialForm = useRef(formData);
  const [attempted, setAttempted] = useState(false);
  const [formOwnerId, setFormOwnerId] = useState(ownerId);
  const [successData, setSuccessData] = useState<OwnerStaffDirectoryCreateSuccessData | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const submittingRef = useRef(false);
  // Reset transient sensitive values whenever the observed local owner changes; render is owner-keyed even before this effect.
  useEffect(() => {
    const next = initialOwnerStaffDirectoryForm();
    initialForm.current = next;
    setFormData(next);
    setAttempted(false);
    setSuccessData(null);
    setError('');
    setFormOwnerId(ownerId);
    submittingRef.current = false;
    setSubmitting(false);
  }, [ownerId]);

  const canRender = !!ownerId && formOwnerId === ownerId;
  const ownedProperties = properties.filter(p => p.ownerId === ownerId && !p.isDeleted);
  const isDirty = canRender && !successData && isOwnerStaffDirectoryFormDirty(formData, initialForm.current);
  const validation = attempted && canRender ? validateOwnerStaffDirectoryCreate(formData, ownerId, ownedProperties) : null;
  const fieldErrors = validation && !validation.ok ? validation.fieldErrors : {};
  const handlePropertyToggle = (id: string) => {
    if (!ownedProperties.some(p => p.id === id)) return;
    setFormData(prev => ({ ...prev, assignedPropertyIds: prev.assignedPropertyIds.includes(id)
      ? prev.assignedPropertyIds.filter(value => value !== id) : [...prev.assignedPropertyIds, id] }));
  };
  const handlePermissionToggle = (key: OwnerStaffDirectoryPermissionKey) => {
    setFormData(prev => prev.roleType !== 'manager' ? prev : ({ ...prev, permissions: { ...prev.permissions, [key]: !prev.permissions[key] } }));
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || successData?.ownerId === ownerId) return;
    setError('');
    if (!ownerId || !canRender) { setError('Owner access required.'); return; }
    setAttempted(true);
    const validation = validateOwnerStaffDirectoryCreate(formData, ownerId, ownedProperties);
    if (!validation.ok) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      if (ownerStaffDirectoryHost.activeOwnerId() !== ownerId) throw new Error('Owner access required.');
      const member = ownerStaffDirectoryHost.createTeamMember(validation.data, ownerId);
      const loginUrl = validation.data.roleType === 'manager' ? OWNER_STAFF_DIRECTORY_ROUTES.managerLogin : OWNER_STAFF_DIRECTORY_ROUTES.staffLogin;
      setSuccessData({ ownerId, email: member.user.email, password: formData.password, loginUrl });
      setFormData(prev => ({ ...prev, password: '' }));
    } catch (cause: unknown) {
      const knownMessages = ['Owner access required.', 'Invalid staff role.', 'Enter a temporary password of at least 6 characters.', 'Name, email and phone are required.', 'Please assign at least one property to this staff member.', 'Invalid property assignment.', 'A user with this email already exists.'];
      setError(cause instanceof Error && knownMessages.includes(cause.message) ? cause.message : 'Failed to create team member.');
      submittingRef.current = false;
    } finally {
      setSubmitting(false);
    }
  };
  return { formData, setFormData, canRender, ownedProperties, successData: successData?.ownerId === ownerId ? successData : null,
    submitting, error: error || (validation && !validation.ok ? validation.message : ''), fieldErrors, isDirty, handleInvalid: () => setAttempted(true), handlePropertyToggle, handlePermissionToggle, handleSubmit };
}
