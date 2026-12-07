import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import SuperadminOwnersDirectoryLegacyRecords from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryLegacyRecords';

describe('archived demonstration search', () => {
  it('finds the existing owner field and does not show unrelated rows', () => {
    render(<SuperadminOwnersDirectoryLegacyRecords/>);
    fireEvent.change(screen.getByRole('textbox',{name:'Search demonstration records by name, ID, or owner'}), {target:{value:'Ramesh Singh'}});
    expect(screen.getByText('Alpha PG Services')).toBeTruthy();
    expect(screen.queryByText('Beta Hostels Ltd')).toBeNull();
  });
});
