import { describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import { SuperadminMasterDataCatalogPreviewHarness } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/tests/harness/SuperadminMasterDataCatalogPreviewHarness';
describe('master_data/master_data_catalog source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminMasterDataCatalogPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Master Data Management" })).toBeTruthy();
  });
  it('switches to the existing Room Types category', () => {
    render(<SuperadminMasterDataCatalogPreviewHarness/>);
    fireEvent.click(screen.getByRole('button', { name: 'Room Types' }));
    expect(screen.getByRole('heading', { name: 'Room Types' })).toBeTruthy();
  });
  it('validates required fields and duplicate codes in the complete local category', async () => {
    render(<SuperadminMasterDataCatalogPreviewHarness/>);
    fireEvent.click(screen.getByRole('button', { name: 'Add New' }));
    fireEvent.click(screen.getByRole('button', { name: 'Save Record' }));
    expect(await screen.findByText('Enter a name.')).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/Name/), { target: { value: 'Duplicate PG' } });
    fireEvent.change(screen.getByLabelText(/Short Code/), { target: { value: 'bpg' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Record' }));
    expect(await screen.findByText('This code already exists in the current category.')).toBeTruthy();
    expect(screen.queryByText('Duplicate PG')).toBeNull();
    fireEvent.change(screen.getByLabelText(/Short Code/), { target: { value: 'NEW' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Record' }));
    expect(await screen.findByText('Duplicate PG')).toBeTruthy();
  });
  it('requires an explicit confirmation before removing a local record', async () => {
    render(<SuperadminMasterDataCatalogPreviewHarness/>);
    const name = "Boys PG";
    fireEvent.click(screen.getByRole('button', {name:'Delete '+name}));
    let dialog = screen.getByRole('alertdialog', {name:'Delete Record?'});
    await act(async () => { fireEvent.click(within(dialog).getByRole('button',{name:'Cancel'})); });
    expect(screen.queryByRole('alertdialog')).toBeNull();
    expect(screen.getByText(name)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', {name:'Delete '+name}));
    dialog = screen.getByRole('alertdialog', {name:'Delete Record?'});
    fireEvent.click(within(dialog).getByRole('button',{name:'Delete'}));
    await waitFor(() => expect(screen.queryByText(name)).toBeNull());
  });
  it('cancels pending local deletion when the supplied category changes', () => {
    const { rerender } = render(<SuperadminMasterDataCatalogPreviewHarness tab="pgTypes"/>);
    fireEvent.click(screen.getByRole('button',{name:'Delete Boys PG'}));
    expect(screen.getByRole('alertdialog',{name:'Delete Record?'})).toBeTruthy();
    rerender(<SuperadminMasterDataCatalogPreviewHarness tab="roomTypes"/>);
    expect(screen.queryByRole('alertdialog')).toBeNull();
    rerender(<SuperadminMasterDataCatalogPreviewHarness tab="pgTypes"/>);
    expect(screen.getByText('Boys PG')).toBeTruthy();
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });
  it('requires explicit discard of dirty form changes and keeps a draft when requested',()=>{
    render(<SuperadminMasterDataCatalogPreviewHarness/>);
    fireEvent.click(screen.getByRole('button',{name:'Add New'}));
    const name=screen.getByLabelText(/Name/);
    fireEvent.change(name,{target:{value:'Unsaved sample'}});
    fireEvent.click(screen.getByRole('button',{name:'Cancel'}));
    expect(screen.getByText('Discard unsaved record changes?')).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByRole('button',{name:'Keep editing'}));
    fireEvent.click(screen.getByRole('button',{name:'Keep editing'}));
    expect((screen.getByLabelText(/Name/) as HTMLInputElement).value).toBe('Unsaved sample');
    expect(screen.queryByText('Discard unsaved record changes?')).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'Close record form'}));
    fireEvent.click(screen.getByRole('button',{name:'Discard changes'}));
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'Add New'}));
    expect((screen.getByLabelText(/Name/) as HTMLInputElement).value).toBe('');
    fireEvent.click(screen.getByRole('button',{name:'Cancel'}));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
