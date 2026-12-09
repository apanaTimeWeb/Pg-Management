import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { OwnerStaffDirectoryHarness } from '@/app/frontend_owner/owner_staff/staff_directory/tests/harness/OwnerStaffDirectoryHarness';
import { createOwnerStaffDirectorySampleRows, createOwnerStaffDirectorySampleRow } from '@/app/frontend_owner/owner_staff/staff_directory/mocks/fixtures/owner_staff_directory.fixtures';

afterEach(cleanup);
describe('Owner Staff isolated presentation preview', () => {
  it('renders populated synthetic table and detail fields without a host provider', () => {
    render(<OwnerStaffDirectoryHarness scenario="ACTIVE_RECORDS" />);
    expect(screen.getByRole('region', { name: 'Synthetic staff preview' })).toBeTruthy();
    expect(screen.getByText('Synthetic Staff')).toBeTruthy();
    expect(screen.getByText('Fixture property')).toBeTruthy();
    expect(screen.getByText('staff@example.test')).toBeTruthy();
    expect(screen.getByText('Granted (demo)')).toBeTruthy();
    expect(screen.getAllByRole('row')).toHaveLength(5);
  });
  it('shows empty table without populated detail', () => {
    render(<OwnerStaffDirectoryHarness scenario="EMPTY_DATA" />);
    expect(screen.getByRole('status').textContent).toContain('No staff members found');
    expect(screen.queryByText('Synthetic Staff')).toBeNull();
  });
  it('withholds fixture data in the denied preview', () => {
    render(<OwnerStaffDirectoryHarness scenario="UNAUTHORIZED" />);
    expect(screen.getByRole('status').textContent).toContain('Preview access denied');
    expect(screen.queryByRole('table')).toBeNull();
    expect(screen.queryByText('Synthetic Staff')).toBeNull();
  });
  it('renders explicit local error and loading scenarios', () => {
    const { rerender } = render(<OwnerStaffDirectoryHarness scenario="LOCAL_ERROR" />);
    expect(screen.getByRole('alert').textContent).toContain('Preview data unavailable');
    rerender(<OwnerStaffDirectoryHarness scenario="LOADING" />);
    expect(screen.getByRole('status').getAttribute('aria-busy')).toBe('true');
    expect(screen.queryByRole('table')).toBeNull();
  });
  it('keeps sample factories independent and preserves unique additions', () => {
    const rows = createOwnerStaffDirectorySampleRows();
    const added = createOwnerStaffDirectorySampleRow(rows, 'cooks');
    expect(added.name).toBe('New Cook');
    expect(added.salary).toBe(15000);
    expect(rows.some(row => row.id === added.id)).toBe(false);
    rows[0]!.name = 'Edited fixture';
    expect(createOwnerStaffDirectorySampleRows()[0]?.name).not.toBe('Edited fixture');
  });
});
