import { SuperadminInfrastructureHealthMain } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/components/SuperadminInfrastructureHealthMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminInfrastructureHealthPreviewHarness } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/tests/harness/SuperadminInfrastructureHealthPreviewHarness';
describe('infrastructure/infrastructure_health source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminInfrastructureHealthPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "System Management" })).toBeTruthy();
  });
  it('renders the existing logs view from its route parameter', () => {
    render(<SuperadminInfrastructureHealthPreviewHarness tab="logs"/>);
    expect(screen.getByRole('heading', { name: "Error Logs" })).toBeTruthy();
  });
  it('exposes a labelled local maintenance draft without enabling persistence', () => {
    render(<SuperadminInfrastructureHealthPreviewHarness tab="maintenance"/>);
    fireEvent.click(screen.getByRole('switch',{name:'Maintenance mode (preview)'}));
    expect(screen.getByLabelText('Maintenance Message to Display')).toBeTruthy();
    expect(screen.getByLabelText('Start Time')).toBeTruthy();
    expect(screen.getByLabelText('Estimated End Time')).toBeTruthy();
    expect(screen.getByRole('button',{name:'Save Configuration'})).toHaveProperty('disabled',true);
  });
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminInfrastructureHealthMain tab="health" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"Error Logs"}));
    expect(onViewChange).toHaveBeenCalledWith("logs");
    expect(screen.queryByRole('heading',{name:"Error Logs"})).toBeNull();
    rerender(<SuperadminInfrastructureHealthMain tab="logs" onViewChange={onViewChange}/>);
    expect(screen.getByRole('heading',{name:"Error Logs"})).toBeTruthy();
  });
});
