import type { Dispatch, SetStateAction } from 'react';
import type { CreateStaffDto, StaffPermissions } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';

export type OwnerStaffDirectoryCreateRole = 'manager' | 'cook';
export type OwnerStaffDirectoryPermissionKey = keyof StaffPermissions;
export type OwnerStaffDirectoryCreateForm = Omit<CreateStaffDto, 'password' | 'roleType' | 'permissions' | 'salary'> & {
  password: string;
  roleType: OwnerStaffDirectoryCreateRole;
  permissions: StaffPermissions;
  salary: number | '';
};
export type OwnerStaffDirectoryField = Exclude<keyof OwnerStaffDirectoryCreateForm, 'permissions'>;
export type OwnerStaffDirectoryFieldErrors = Partial<Record<OwnerStaffDirectoryField, string>>;
export type OwnerStaffDirectoryCreateFormProps = {
  formData: OwnerStaffDirectoryCreateForm;
  setFormData: Dispatch<SetStateAction<OwnerStaffDirectoryCreateForm>>;
  fieldErrors?: OwnerStaffDirectoryFieldErrors;
};
export type OwnerStaffDirectoryPropertyOption = { id: string; name: string; address: string; ownerId: string; isDeleted?: boolean };
export type OwnerStaffDirectoryCreateSuccessData = { ownerId: string; email: string; password: string; loginUrl: string };
export type OwnerStaffDirectoryCreateValidation = { ok: true; data: CreateStaffDto } | { ok: false; message: string; fieldErrors: OwnerStaffDirectoryFieldErrors };
