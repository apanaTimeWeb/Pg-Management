import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminMasterDataCatalogPreviewHarness } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/tests/harness/SuperadminMasterDataCatalogPreviewHarness';
vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams() }));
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
});
