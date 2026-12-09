import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useOwnerStaffDirectoryCreate } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryCreate';
import { initialOwnerStaffDirectoryForm } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryCreateValidation';
import type { FormEvent } from 'react';
import type { CreateStaffDto } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';
import type { OwnerStaffDirectoryPropertyOption } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

const mock = vi.hoisted(() => ({
  owner: 'a' as string | null,
  create: vi.fn((data: CreateStaffDto, _owner: string) => ({ user: { email: data.email } })),
}));
vi.mock('@/app/frontend_owner/owner_lib/owner_api/OwnerTeam', () => ({
  getActiveTeamOwnerId: () => mock.owner,
  teamApi: { createTeamMember: mock.create },
}));
const properties: OwnerStaffDirectoryPropertyOption[] = [
  { id: 'p1', ownerId: 'a', name: 'Fixture A', address: 'Fixture address' },
  { id: 'p2', ownerId: 'b', name: 'Fixture B', address: 'Fixture address' },
];
const valid = () => ({
  ...initialOwnerStaffDirectoryForm(), name: 'Synthetic Fixture', phone: '0000000000',
  email: 'fixture@example.test', password: 'fixture-only-password',
  assignedPropertyIds: ['p1'], joinDate: '2024-02-29',
});
const event = () => ({ preventDefault: vi.fn() }) as unknown as FormEvent<HTMLFormElement>;

beforeEach(() => { mock.owner = 'a'; mock.create.mockClear(); });

describe('Owner Staff creation owner-scoped orchestration', () => {
  it('filters property options and ignores a foreign selection', () => {
    const { result } = renderHook(() => useOwnerStaffDirectoryCreate('a', properties));
    expect(result.current.ownedProperties.map(p => p.id)).toEqual(['p1']);
    act(() => result.current.handlePropertyToggle('p2'));
    expect(result.current.formData.assignedPropertyIds).toEqual([]);
  });

  it('does not call provisioning on invalid form submission', () => {
    const { result } = renderHook(() => useOwnerStaffDirectoryCreate('a', properties));
    act(() => result.current.handleSubmit(event()));
    expect(mock.create).not.toHaveBeenCalled();
    expect(result.current.error).toBeTruthy();
  });

  it('submits once, clears form password and retains only owner-keyed handoff', () => {
    const { result } = renderHook(() => useOwnerStaffDirectoryCreate('a', properties));
    act(() => result.current.setFormData(valid()));
    act(() => {
      const submit = result.current.handleSubmit;
      submit(event());
      submit(event());
    });
    expect(mock.create).toHaveBeenCalledTimes(1);
    expect(mock.create).toHaveBeenCalledWith(expect.objectContaining({ assignedPropertyIds: ['p1'] }), 'a');
    expect(result.current.formData.password).toBe('');
    expect(result.current.successData).toMatchObject({ ownerId: 'a', email: 'fixture@example.test' });
  });

  it('rechecks active local owner before writing', () => {
    const { result } = renderHook(() => useOwnerStaffDirectoryCreate('a', properties));
    act(() => result.current.setFormData(valid()));
    mock.owner = 'b';
    act(() => result.current.handleSubmit(event()));
    expect(mock.create).not.toHaveBeenCalled();
    expect(result.current.error).toBe('Owner access required.');
  });

  it('clears old owner credential state on observed owner switch', () => {
    const { result, rerender } = renderHook(({ owner }: { owner: string }) => useOwnerStaffDirectoryCreate(owner, properties), { initialProps: { owner: 'a' } });
    act(() => result.current.setFormData(valid()));
    act(() => result.current.handleSubmit(event()));
    expect(result.current.successData?.ownerId).toBe('a');
    mock.owner = 'b';
    rerender({ owner: 'b' });
    expect(result.current.successData).toBeNull();
    expect(result.current.formData.password).toBe('');
    expect(result.current.formData.assignedPropertyIds).toEqual([]);
    expect(result.current.ownedProperties.map(p => p.id)).toEqual(['p2']);
  });

  it('sanitizes unexpected errors and permits a later retry', () => {
    const { result } = renderHook(() => useOwnerStaffDirectoryCreate('a', properties));
    act(() => result.current.setFormData(valid()));
    mock.create.mockImplementationOnce(() => { throw new Error('synthetic private diagnostic'); });
    act(() => result.current.handleSubmit(event()));
    expect(result.current.error).toBe('Failed to create team member.');
    act(() => result.current.handleSubmit(event()));
    expect(mock.create).toHaveBeenCalledTimes(2);
    expect(result.current.successData?.ownerId).toBe('a');
  });
});

describe('Field validation and unsaved state', () => {
  it('native invalid event activates errors without service writes, then errors clear on correction', () => {
    const { result } = renderHook(() => useOwnerStaffDirectoryCreate('a', properties));
    act(() => result.current.handleInvalid());
    expect(result.current.fieldErrors.name).toBeTruthy();
    expect(mock.create).not.toHaveBeenCalled();
    act(() => result.current.setFormData(prev => ({ ...prev, name: 'Synthetic' })));
    expect(result.current.fieldErrors.name).toBeUndefined();
    expect(result.current.fieldErrors.password).toBeTruthy();
    expect(result.current.isDirty).toBe(true);
  });
  it('clears dirty state after successful creation', () => {
    const { result } = renderHook(() => useOwnerStaffDirectoryCreate('a', properties));
    expect(result.current.isDirty).toBe(false);
    act(() => result.current.setFormData(valid()));
    expect(result.current.isDirty).toBe(true);
    act(() => result.current.handleSubmit(event()));
    expect(result.current.isDirty).toBe(false);
  });
  it('clears dirty and field error state on observed owner change', () => {
    const { result, rerender } = renderHook(({ owner }: { owner: string }) => useOwnerStaffDirectoryCreate(owner, properties), { initialProps: { owner: 'a' } });
    act(() => result.current.setFormData(prev => ({ ...prev, name: 'Synthetic' })));
    act(() => result.current.handleInvalid());
    expect(result.current.isDirty).toBe(true);
    mock.owner = 'b';
    rerender({ owner: 'b' });
    expect(result.current.isDirty).toBe(false);
    expect(result.current.fieldErrors).toEqual({});
    expect(result.current.formData.name).toBe('');
  });
});
