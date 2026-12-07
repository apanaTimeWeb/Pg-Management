import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminTicketsHelpdeskMain } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskMain';
describe('helpdesk local preview', () => {
  it('filters source fixtures and exposes an accessible detail control without live mutations', () => {
    render(<SuperadminTicketsHelpdeskMain />);
    expect(screen.getByRole('button', { name: 'Create Ticket' })).toHaveProperty('disabled', true);
    fireEvent.change(screen.getByRole('textbox', { name: 'Search sample tickets' }), { target: { value: 'TKT-1042' } });
    expect(screen.getByText('Payment Gateway Integration Failed')).toBeTruthy();
    expect(screen.queryByText('Unable to login to Dashboard')).toBeNull();
    fireEvent.change(screen.getByRole('textbox', { name: 'Search sample tickets' }), { target: { value: 'not-a-ticket' } });
    expect(screen.getByText('No matching sample tickets.')).toBeTruthy();
  });
  it('does not substitute the payment thread or another user for a selected login ticket', () => {
    render(<SuperadminTicketsHelpdeskMain/>);
    fireEvent.click(screen.getByRole('button', { name: 'View TKT-1041' }));
    expect(screen.getByRole('heading', { name: 'Unable to login to Dashboard' })).toBeTruthy();
    expect(screen.getByText('No conversation fixture exists for this ticket.')).toBeTruthy();
    expect(screen.getByText('Neha Verma (Student)')).toBeTruthy();
    expect(screen.queryByText(/webhook verification step/)).toBeNull();
    expect(screen.queryByText('Rahul Sharma')).toBeNull();
    expect(screen.getByRole('textbox', { name: 'Reply unavailable in preview' })).toHaveProperty('disabled', true);
  });
  it('preserves the original payment conversation only for its source sample', () => {
    render(<SuperadminTicketsHelpdeskMain/>);
    fireEvent.click(screen.getByRole('button', { name: 'View TKT-1042' }));
    expect(screen.getByText(/webhook verification step/)).toBeTruthy();
  });
});
