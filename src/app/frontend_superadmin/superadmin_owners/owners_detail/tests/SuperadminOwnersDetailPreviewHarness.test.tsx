import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { SuperadminOwnersDetailPreviewHarness } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/tests/harness/SuperadminOwnersDetailPreviewHarness';
describe('owners/owners_detail source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminOwnersDetailPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Sharma Homes" })).toBeTruthy();
  });
  it('fails closed for an unmatched owner identity', () => {
    render(<SuperadminOwnersDetailPreviewHarness id="unmatched-owner"/>);
    expect(screen.getByRole('heading', { name: 'Owner not found' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Sharma Homes' })).toBeNull();
  });
  it('renders the existing owners destination as a native link without Next navigation context', () => {
    render(<SuperadminOwnersDetailPreviewHarness/>);
    expect(screen.getByRole('link',{name:'Back to owners'}).getAttribute('href')).toBe('/frontend_superadmin/superadmin_owners');
  });
});

it('opens the named reset preview, cancels without mutation and retains the unavailable notice on confirmation', () => {
  render(<SuperadminOwnersDetailPreviewHarness/>);
  const trigger = screen.getByRole('button',{name:'Reset Password'});
  trigger.focus();
  fireEvent.click(trigger);
  let dialog = screen.getByRole('dialog',{name:'Reset Password'});
  expect(within(dialog).getByRole('button',{name:'Cancel'})).toBe(document.activeElement);
  fireEvent.click(within(dialog).getByRole('button',{name:'Cancel'}));
  expect(screen.queryByRole('dialog',{name:'Reset Password'})).toBeNull();
  expect(document.activeElement).toBe(trigger);
  fireEvent.click(trigger);
  dialog = screen.getByRole('dialog',{name:'Reset Password'});
  fireEvent.click(within(dialog).getByRole('button',{name:'Confirm Reset'}));
  expect(screen.queryByRole('dialog',{name:'Reset Password'})).toBeNull();
  expect(screen.getByText(/Password reset is unavailable until the authorized Superadmin backend contract is verified/)).toBeTruthy();
});

it('retains an unavailable internal note draft and clears it only explicitly',()=>{
  render(<SuperadminOwnersDetailPreviewHarness/>);
  const draft=screen.getByLabelText('Draft internal note');
  fireEvent.change(draft,{target:{value:'Local draft'}});
  fireEvent.click(screen.getByRole('button',{name:'Save Note'}));
  expect(screen.getByText(/Internal note is unavailable/)).toBeTruthy();
  expect(draft).toHaveProperty('value','Local draft');
  const dirty=new Event('beforeunload',{cancelable:true});window.dispatchEvent(dirty);expect(dirty.defaultPrevented).toBe(true);
  fireEvent.click(screen.getByRole('button',{name:'Clear draft note'}));
  expect(draft).toHaveProperty('value','');
});
