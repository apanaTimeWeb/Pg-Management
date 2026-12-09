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

  it('builds the canonical create route without using the detail builder', () => {
    expect(OWNER_STAFF_DIRECTORY_ROUTES.create).toBe(base + '/create');
  });

  it('preserves unresolved Team aliases without activating them', () => {
    expect(OWNER_STAFF_DIRECTORY_ROUTES.legacyTeamCreate).toBe('/owner/team/create');
    expect(OWNER_STAFF_DIRECTORY_ROUTES.legacyTeamDetails('a/b')).toBe('/owner/team/a/b');
  });

  it('preserves role login handoff paths', () => {
    expect(OWNER_STAFF_DIRECTORY_ROUTES.managerLogin).toBe('/manager/login');
    expect(OWNER_STAFF_DIRECTORY_ROUTES.staffLogin).toBe('/staff/login');
  });

  it('does not advertise an unverified HTTP endpoint', () => {
    expect(OWNER_STAFF_DIRECTORY_API).toEqual({});
  });
});
