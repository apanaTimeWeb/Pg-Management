import { describe, expect, it, vi } from 'vitest';
import LegacyStaffDetailsPage from '@/app/frontend_owner/owner_team/[id]/page';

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
