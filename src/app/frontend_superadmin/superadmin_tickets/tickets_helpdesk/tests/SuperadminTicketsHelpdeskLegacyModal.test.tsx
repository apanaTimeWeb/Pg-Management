import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SuperadminTicketsHelpdeskCreateModal } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskCreateModal';
import { DEFAULT_CREATE_TICKET_FORM_DATA } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/constants/superadmin_tickets_helpdesk.constants';
describe('legacy ticket form',()=>{it('requires a valid preview owner and required text before submission',async()=>{const onSubmit=vi.fn();render(<SuperadminTicketsHelpdeskCreateModal isOpen onClose={vi.fn()} owners={[{id:'demo',name:'Demo',businessName:'Demo PG'}]} formData={DEFAULT_CREATE_TICKET_FORM_DATA} setFormData={vi.fn()} onSubmit={onSubmit}/>);fireEvent.click(screen.getByRole('button',{name:'Create Ticket'}));expect(await screen.findByText('Select an existing preview owner.')).toBeTruthy();expect(onSubmit).not.toHaveBeenCalled();fireEvent.change(screen.getByLabelText(/Select Owner/),{target:{value:'demo'}});fireEvent.change(screen.getByLabelText(/Title/),{target:{value:' Demo '}});fireEvent.change(screen.getByLabelText(/Description/),{target:{value:'Detail'}});fireEvent.click(screen.getByRole('button',{name:'Create Ticket'}));await waitFor(()=>expect(onSubmit).toHaveBeenCalledWith({ownerId:'demo',title:'Demo',description:'Detail',priority:'Medium'}));});});

it('preserves an edited ticket until discard is explicitly confirmed',()=>{
  const close=vi.fn();
  render(<SuperadminTicketsHelpdeskCreateModal isOpen onClose={close} owners={[{id:'demo',name:'Demo',businessName:'Demo PG'}]} formData={DEFAULT_CREATE_TICKET_FORM_DATA} setFormData={vi.fn()} onSubmit={vi.fn()}/>);
  fireEvent.change(screen.getByLabelText(/Title/),{target:{value:'Draft ticket'}});
  fireEvent.click(screen.getByRole('button',{name:'Cancel'}));
  expect(screen.getByText('Discard unsaved changes?')).toBeTruthy();expect(close).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button',{name:'Keep editing'}));
  expect(screen.getByLabelText(/Title/)).toHaveProperty('value','Draft ticket');
  fireEvent.click(screen.getByRole('button',{name:'Cancel'}));
  fireEvent.click(screen.getByRole('button',{name:'Discard changes'}));expect(close).toHaveBeenCalledTimes(1);
});
