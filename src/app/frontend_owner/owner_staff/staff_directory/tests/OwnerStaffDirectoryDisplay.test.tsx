import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { maskSensitiveData, displayValue, displayStaffDate, nextSampleStaffId } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryDisplay';
import { OwnerStaffDirectorySampleTable } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectorySampleTable';

afterEach(cleanup);

describe('Staff directory display safety', () => {
  it('masks full phone numbers and preserves only the last four digits', () => {
    expect(maskSensitiveData('+91 12345 67890')).toBe('••••••7890');
    expect(maskSensitiveData('1234')).toBe('••••');
    expect(maskSensitiveData('synthetic nonnumeric input')).toBe('••••');
  });
  it('renders absent or blank phone and other values with an en dash', () => {
    expect(maskSensitiveData(undefined)).toBe('–');
    expect(maskSensitiveData(' ')).toBe('–');
    expect(displayValue(null)).toBe('–');
    expect(displayValue(' ')).toBe('–');
    expect(displayValue(NaN)).toBe('–');
    expect(displayValue(0)).toBe('0');
  });
  it('renders an invalid date safely and formats a valid date', () => {
    expect(displayStaffDate('invalid')).toBe('–');
    expect(displayStaffDate(undefined)).toBe('–');
    expect(displayStaffDate('2024-02-29T12:00:00Z', true)).toBe(
      new Date('2024-02-29T12:00:00Z').toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })
    );
  });
  it('allocates unique sample IDs even with existing gaps and repeated insertion', () => {
    const rows = [{ id: 'EMP-1' }, { id: 'EMP-101' }];
    for (let i = 0; i < 1000; i++) {
      const id = nextSampleStaffId(rows);
      expect(rows.some(row => row.id === id)).toBe(false);
      rows.push({ id });
    }
    expect(new Set(rows.map(row => row.id)).size).toBe(1002);
  });
  it('does not render the unmasked fixture phone and exposes disabled sample actions', () => {
    const phone = '+91 12345 67890';
    render(<OwnerStaffDirectorySampleTable filteredStaff={[{
      id: 'EMP-1', name: 'Synthetic Staff', role: 'Cook', phone,
      property: 'Fixture property', salary: 0, status: 'Active',
    }]} />);
    expect(screen.queryByText(phone)).toBeNull();
    expect(screen.getByText(/••••••7890/)).toBeTruthy();
    expect(screen.getByText('₹0')).toBeTruthy();
    const button = screen.getByRole('button', { name: 'View profile unavailable in sample view' });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getAllByRole('columnheader')).toHaveLength(5);
  });
  it('renders an announced five-column empty state', () => {
    render(<OwnerStaffDirectorySampleTable filteredStaff={[]} />);
    const status = screen.getByRole('status');
    expect(status.textContent).toBe('No staff members found.');
    expect(status.closest('td')?.colSpan).toBe(5);
  });
});
