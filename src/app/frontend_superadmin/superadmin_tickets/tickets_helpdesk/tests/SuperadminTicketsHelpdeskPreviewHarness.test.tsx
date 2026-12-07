import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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
    expect(screen.getByText('No ticket metrics available.')).toBeTruthy();
    expect(screen.queryByText('Payment Gateway Integration Failed')).toBeNull();
    expect(screen.getByRole('button', { name: 'Create Ticket' })).toHaveProperty('disabled', true);
  });
  it('updates selected detail by current supplied identity and clears it when the record disappears', () => {
    const first = {id:'preview-1',subject:'Initial subject',category:'Support',priority:'High',status:'Open',user:'Sample',date:'Today'};
    const {rerender} = render(<SuperadminTicketsHelpdeskPreviewHarness tickets={[first]}/>);
    fireEvent.click(screen.getByRole('button',{name:'View preview-1'}));
    expect(screen.getByRole('heading',{name:'Initial subject'})).toBeTruthy();
    rerender(<SuperadminTicketsHelpdeskPreviewHarness tickets={[{...first,subject:'Updated subject'}]}/>);
    expect(screen.getByRole('heading',{name:'Updated subject'})).toBeTruthy();
    expect(screen.queryByText('Initial subject')).toBeNull();
    rerender(<SuperadminTicketsHelpdeskPreviewHarness tickets={[]}/>);
    expect(screen.getByText('No matching sample tickets.')).toBeTruthy();
    expect(screen.queryByRole('heading',{name:'Updated subject'})).toBeNull();
  });
  it('switches between the existing populated display and an explicit empty scenario', () => {
    render(<SuperadminTicketsHelpdeskPreviewHarness/>);
    expect(screen.getByText("Payment Gateway Integration Failed")).toBeTruthy();
    const selector = screen.getByRole('combobox',{name:'Preview scenario'});
    fireEvent.change(selector,{target:{value:'EMPTY_DATA'}});
    expect(screen.getByText("No matching sample tickets.")).toBeTruthy();
    expect(screen.queryByText("Payment Gateway Integration Failed")).toBeNull();
    fireEvent.change(selector,{target:{value:'ACTIVE_RECORDS'}});
    expect(screen.getByText("Payment Gateway Integration Failed")).toBeTruthy();
  });
});
