import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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
});
