import { describe, expect, it } from 'vitest';
import { superadminNavigationPathMatches, superadminNavigationLinkMatches } from '@/app/frontend_superadmin/superadmin_navigation/utils/superadminNavigationMatch';
describe('Superadmin navigation route matching', () => {
  it('matches nested routes, but not sibling prefixes', () => {
    expect(superadminNavigationPathMatches('/frontend_superadmin/superadmin_owners/123', '/frontend_superadmin/superadmin_owners')).toBe(true);
    expect(superadminNavigationPathMatches('/frontend_superadmin/superadmin_owners_other', '/frontend_superadmin/superadmin_owners')).toBe(false);
  });
  it('matches query parameters regardless of order', () => {
    expect(superadminNavigationLinkMatches('/frontend_superadmin/superadmin_properties', new URLSearchParams('page=2&tab=pending'), '/frontend_superadmin/superadmin_properties?tab=pending')).toBe(true);
    expect(superadminNavigationLinkMatches('/frontend_superadmin/superadmin_properties', new URLSearchParams('tab=archived'), '/frontend_superadmin/superadmin_properties?tab=pending')).toBe(false);
  });
});
