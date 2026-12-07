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
    for (const button of screen.getAllByRole('button', { name: 'Add New PG' })) fireEvent.click(button);
    expect(onNavigate).toHaveBeenCalledWith('/frontend_superadmin/superadmin_properties/properties_onboarding');
  });
  it('delegates local view navigation to its host while leaving extracted navigation independent', () => {
    const onViewChange = vi.fn();
    const onNavigate = vi.fn();
    const { rerender } = render(<SuperadminPropertiesPortfolioPreviewHarness tab="all" onNavigate={onNavigate} onViewChange={onViewChange}/>);
    const viewButton = screen.getByRole('button',{name:"Pending PGs"});
    fireEvent.click(viewButton);
    expect(onViewChange).toHaveBeenCalledWith("pending");
    expect(onNavigate).not.toHaveBeenCalled();
    expect(viewButton.getAttribute('aria-pressed')).toBe('false');
    rerender(<SuperadminPropertiesPortfolioPreviewHarness tab="pending" onNavigate={onNavigate} onViewChange={onViewChange}/>);
    expect(screen.getByRole('button',{name:"Pending PGs"}).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('Green Valley PG')).toBeTruthy();
    expect(screen.queryByText('Sunshine Boys PG')).toBeNull();
  });
  it('delegates the add compatibility link through the injected navigation port', () => {
    const onNavigate = vi.fn();
    render(<SuperadminPropertiesPortfolioPreviewHarness tab="add" onNavigate={onNavigate}/>);
    const link = screen.getByRole('link',{name:"Open property onboarding"});
    expect(link.getAttribute('href')).toBe("/frontend_superadmin/superadmin_properties/properties_onboarding");
    fireEvent.click(link);
    expect(onNavigate).toHaveBeenCalledWith("/frontend_superadmin/superadmin_properties/properties_onboarding");
  });
  it('clears departed property details and does not restore an old selection',()=>{
    const onNavigate=vi.fn();
    const {rerender}=render(<SuperadminPropertiesPortfolioPreviewHarness tab="all" onNavigate={onNavigate}/>);
    fireEvent.click(screen.getByRole('button',{name:'View property Sunshine Boys PG'}));
    expect(screen.getByRole('heading',{name:'Sunshine Boys PG'})).toBeTruthy();
    expect(screen.getAllByText('Not available')).toHaveLength(3);
    rerender(<SuperadminPropertiesPortfolioPreviewHarness tab="pending" onNavigate={onNavigate}/>);
    expect(screen.queryByRole('heading',{name:'Sunshine Boys PG'})).toBeNull();
    expect(screen.getByRole('button',{name:'View property Green Valley PG'})).toBeTruthy();
    rerender(<SuperadminPropertiesPortfolioPreviewHarness tab="all" onNavigate={onNavigate}/>);
    expect(screen.queryByRole('heading',{name:'Sunshine Boys PG'})).toBeNull();
    expect(screen.getByRole('button',{name:'View property Sunshine Boys PG'})).toBeTruthy();
  });
  it('shows a visible empty state after filtering the preview',async()=>{
    render(<SuperadminPropertiesPortfolioPreviewHarness tab="all" onNavigate={vi.fn()}/>);
    fireEvent.change(screen.getByRole('searchbox',{name:'Search properties'}),{target:{value:'no-matching-property'}});
    expect(await screen.findByText('No matching sample properties.')).toBeTruthy();
  });
  it('does not display full owner contact numbers in the property list',()=>{
    render(<SuperadminPropertiesPortfolioPreviewHarness onNavigate={vi.fn()}/>);
    expect(screen.getByText('•••• 3210')).toBeTruthy();
    expect(screen.queryByText('+91 9876543210')).toBeNull();
  });
});
