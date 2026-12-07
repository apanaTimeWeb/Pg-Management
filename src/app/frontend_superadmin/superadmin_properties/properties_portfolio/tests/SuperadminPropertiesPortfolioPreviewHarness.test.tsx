import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminPropertiesPortfolioPreviewHarness } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/tests/harness/SuperadminPropertiesPortfolioPreviewHarness';
describe('properties/properties_portfolio source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminPropertiesPortfolioPreviewHarness onNavigate={vi.fn()}/>);
    expect(screen.getByRole('heading', { name: "PG / Organization Management" })).toBeTruthy();
  });
  it('filters to the existing pending property fixture', () => {
    render(<SuperadminPropertiesPortfolioPreviewHarness tab="pending" onNavigate={vi.fn()}/>);
    expect(screen.getByText('Green Valley PG')).toBeTruthy();
    expect(screen.queryByText('Sunshine Boys PG')).toBeNull();
  });
  it('requests onboarding navigation without creating a property', () => {
    const onNavigate = vi.fn();
    render(<SuperadminPropertiesPortfolioPreviewHarness onNavigate={onNavigate}/>);
    fireEvent.click(screen.getByRole('button', { name: 'Add New PG' }));
    expect(onNavigate).toHaveBeenCalledWith('/frontend_superadmin/superadmin_properties/properties_onboarding');
  });
});
