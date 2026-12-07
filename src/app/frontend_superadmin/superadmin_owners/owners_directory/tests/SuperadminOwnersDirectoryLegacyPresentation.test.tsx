import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminOwnersDirectoryLegacyStatusBadge } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryLegacyStatusBadge';
import { superadminOwnersDirectoryFormatCurrency } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/utils/superadmin_owners_directory_currency.utils';

import { maskSuperadminOwnersDirectoryPhone, maskSuperadminOwnersDirectoryEmail } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/utils/superadmin_owners_directory_contact.utils';
describe('SuperadminOwnersDirectory local presentation ownership', () => {
  it('preserves the existing legacy status visual mapping', () => {
    const { rerender } = render(<SuperadminOwnersDirectoryLegacyStatusBadge status="Active" />);
    expect(screen.getByText('ACTIVE').className).toContain('text-success');
    rerender(<SuperadminOwnersDirectoryLegacyStatusBadge status="Inactive" />);
    expect(screen.getByText('INACTIVE').className).toContain('text-info');
  });
  it('preserves the existing whole-rupee INR formatting', () => {
    expect(superadminOwnersDirectoryFormatCurrency(12345)).toBe(new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(12345));
  });
  it('never reveals raw short or malformed contact fields in a list',()=>{
    expect(maskSuperadminOwnersDirectoryPhone('+91 9876543210')).toBe('•••• 3210');
    expect(maskSuperadminOwnersDirectoryPhone('1234')).toBe('••••');
    expect(maskSuperadminOwnersDirectoryPhone('')).toBe('—');
    expect(maskSuperadminOwnersDirectoryEmail('person@example.com')).toBe('••••@example.com');
    expect(maskSuperadminOwnersDirectoryEmail('malformed')).toBe('••••');
    expect(maskSuperadminOwnersDirectoryEmail('')).toBe('—');
  });
});
