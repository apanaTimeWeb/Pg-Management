import { describe, expect, it } from 'vitest';
import { OWNER_STAFF_DIRECTORY_API, OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';

const base = '/frontend_owner/owner_staff/staff_directory';

describe('Owner staff directory route contract', () => {
  it('preserves every directory view including Team', () => {
    const r = OWNER_STAFF_DIRECTORY_ROUTES;
    expect([r.page, r.all, r.managers, r.cooks, r.team]).toEqual([
      base, base, base + '?view=managers', base + '?view=cooks', base + '?view=team',
    ]);
  });

  it('builds the canonical staff detail route', () => {
    expect(OWNER_STAFF_DIRECTORY_ROUTES.details('usr_123')).toBe(base + '/usr_123');
  });

  it('encodes reserved and Unicode characters in the staff ID', () => {
    expect(OWNER_STAFF_DIRECTORY_ROUTES.details('a/b ?#%+é')).toBe(
      base + '/a%2Fb%20%3F%23%25%2B%C3%A9',
    );
  });

  it('does not advertise an unverified HTTP endpoint', () => {
    expect(OWNER_STAFF_DIRECTORY_API).toEqual({});
  });
});
