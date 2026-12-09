import { describe, expect, it, vi } from 'vitest';
import LegacyStaffDetailsPage from '@/app/frontend_owner/owner_team/[id]/page';
import LegacyTeamPage from '@/app/frontend_owner/owner_team/page';
import LegacyCreatePage from '@/app/frontend_owner/owner_team/owner_create/page';

const { redirect } = vi.hoisted(() => ({
  redirect: vi.fn((target: string): never => { throw new Error(target); }),
}));

vi.mock('next/navigation', () => ({ redirect }));

const base = '/frontend_owner/owner_staff/staff_directory';

function navigate(id: string, values: Record<string, string | string[] | undefined>) {
  return LegacyStaffDetailsPage({
    params: Promise.resolve({ id }),
    searchParams: Promise.resolve(values),
  });
}

describe('Owner staff details legacy route compatibility', () => {
  it('redirects a normal ID without adding a query suffix', async () => {
    await expect(navigate('usr_123', {})).rejects.toThrow(base + '/usr_123');
    expect(redirect).toHaveBeenLastCalledWith(base + '/usr_123');
  });

  it('preserves repeated, empty and encoded query values', async () => {
    const target = base + '/a%2Fb?q=a+%26+b&tag=one&tag=two&empty=';
    await expect(navigate('a/b', { q: 'a & b', tag: ['one', 'two'], empty: '', missing: undefined }))
      .rejects.toThrow(target);
    expect(redirect).toHaveBeenLastCalledWith(target);
  });

  it('omits undefined values and empty arrays', async () => {
    await expect(navigate('usr_123', { missing: undefined, tag: [] }))
      .rejects.toThrow(base + '/usr_123');
    expect(redirect).toHaveBeenLastCalledWith(base + '/usr_123');
  });
});

describe('Owner staff list and create legacy route compatibility', () => {
  it('always selects Team for the legacy list', async () => {
    const target = base + '?view=team';
    await expect(LegacyTeamPage({ searchParams: Promise.resolve({}) })).rejects.toThrow(target);
    expect(redirect).toHaveBeenLastCalledWith(target);
  });

  it('retains filters while overriding an incoming view', async () => {
    const target = base + '?q=a+%26+b&tag=one&tag=two&view=team';
    await expect(LegacyTeamPage({ searchParams: Promise.resolve({
      view: 'cooks', q: 'a & b', tag: ['one', 'two'], missing: undefined,
    }) })).rejects.toThrow(target);
    expect(redirect).toHaveBeenLastCalledWith(target);
  });

  it('redirects the legacy creation page without a query suffix', async () => {
    const target = base + '/create';
    await expect(LegacyCreatePage({ searchParams: Promise.resolve({}) })).rejects.toThrow(target);
    expect(redirect).toHaveBeenLastCalledWith(target);
  });

  it('preserves repeated, empty and encoded create query values', async () => {
    const target = base + '/create?q=a+%26+b&tag=one&tag=two&empty=';
    await expect(LegacyCreatePage({ searchParams: Promise.resolve({
      q: 'a & b', tag: ['one', 'two'], empty: '', missing: undefined,
    }) })).rejects.toThrow(target);
    expect(redirect).toHaveBeenLastCalledWith(target);
  });

  it('omits undefined and empty arrays in create redirects', async () => {
    const target = base + '/create';
    await expect(LegacyCreatePage({ searchParams: Promise.resolve({
      tag: [], missing: undefined,
    }) })).rejects.toThrow(target);
    expect(redirect).toHaveBeenLastCalledWith(target);
  });
});
