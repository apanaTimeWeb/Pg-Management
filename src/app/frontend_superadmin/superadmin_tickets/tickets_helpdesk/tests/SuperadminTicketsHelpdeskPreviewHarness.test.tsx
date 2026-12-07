import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminTicketsHelpdeskPreviewHarness } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/tests/harness/SuperadminTicketsHelpdeskPreviewHarness';
describe('tickets/tickets_helpdesk source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminTicketsHelpdeskPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Support & Helpdesk" })).toBeTruthy();
  });
  it('does not enable the unsupported Create Ticket action', () => {
    render(<SuperadminTicketsHelpdeskPreviewHarness/>);
    expect(screen.getByRole('button', { name: "Create Ticket" })).toHaveProperty('disabled', true);
  });
  it('renders an explicitly empty fixture without falling back to sample tickets', () => {
    render(<SuperadminTicketsHelpdeskPreviewHarness tickets={[]} stats={[]}/>);
    expect(screen.getByText('No matching sample tickets.')).toBeTruthy();
    expect(screen.queryByText('Payment Gateway Integration Failed')).toBeNull();
    expect(screen.getByRole('button', { name: 'Create Ticket' })).toHaveProperty('disabled', true);
  });
});
