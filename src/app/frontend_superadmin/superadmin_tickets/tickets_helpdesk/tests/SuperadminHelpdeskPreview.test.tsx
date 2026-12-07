import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminSupportHelpdeskMain } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminSupportHelpdeskMain';
describe('helpdesk local preview', () => {
  it('filters source fixtures and exposes an accessible detail control without live mutations', () => {
    render(<SuperadminSupportHelpdeskMain />);
    expect(screen.getByRole('button', { name: 'Create Ticket' })).toHaveProperty('disabled', true);
    fireEvent.change(screen.getByRole('textbox', { name: 'Search sample tickets' }), { target: { value: 'TKT-1042' } });
    expect(screen.getByText('Payment Gateway Integration Failed')).toBeTruthy();
    expect(screen.queryByText('Unable to login to Dashboard')).toBeNull();
    fireEvent.change(screen.getByRole('textbox', { name: 'Search sample tickets' }), { target: { value: 'not-a-ticket' } });
    expect(screen.getByText('No matching sample tickets.')).toBeTruthy();
  });
});
