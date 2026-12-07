import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminBillingTransactionsPreviewHarness } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/tests/harness/SuperadminBillingTransactionsPreviewHarness';
describe('billing/billing_transactions source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminBillingTransactionsPreviewHarness onNavigate={vi.fn()}/>);
    expect(screen.getByRole('heading', { name: "Billing & Payments" })).toBeTruthy();
  });
  it('requests the existing invoice route without a financial mutation', () => {
    const onNavigate = vi.fn();
    render(<SuperadminBillingTransactionsPreviewHarness onNavigate={onNavigate}/>);
    fireEvent.click(screen.getByRole('button', { name: "Invoices" }));
    expect(onNavigate).toHaveBeenCalledWith("/frontend_superadmin/superadmin_billing/billing_invoices");
  });
  it('requests the existing refund route without a financial mutation', () => {
    const onNavigate = vi.fn();
    render(<SuperadminBillingTransactionsPreviewHarness onNavigate={onNavigate}/>);
    fireEvent.click(screen.getByRole('button', { name: 'Refunds Management' }));
    expect(onNavigate).toHaveBeenCalledWith('/frontend_superadmin/superadmin_billing/billing_refunds');
  });
  it('delegates local view navigation to its host while leaving extracted navigation independent', () => {
    const onViewChange = vi.fn();
    const onNavigate = vi.fn();
    const { rerender } = render(<SuperadminBillingTransactionsPreviewHarness tab="transactions" onNavigate={onNavigate} onViewChange={onViewChange}/>);
    const viewButton = screen.getByRole('button',{name:"Failed Payments"});
    fireEvent.click(viewButton);
    expect(onViewChange).toHaveBeenCalledWith("failed");
    expect(onNavigate).not.toHaveBeenCalled();
    expect(viewButton.getAttribute('aria-pressed')).toBe('false');
    rerender(<SuperadminBillingTransactionsPreviewHarness tab="failed" onNavigate={onNavigate} onViewChange={onViewChange}/>);
    expect(screen.getByRole('button',{name:"Failed Payments"}).getAttribute('aria-pressed')).toBe('true');
  });
  it('exposes the existing settlement and gateway route selectors without enabling financial operations', () => {
    const onViewChange = vi.fn();
    const onNavigate = vi.fn();
    const { rerender } = render(<SuperadminBillingTransactionsPreviewHarness tab="settlements" onNavigate={onNavigate} onViewChange={onViewChange}/>);
    expect(screen.getByRole('button',{name:'Settlement Reports'}).getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button',{name:'Payment Gateways Config'}));
    expect(onViewChange).toHaveBeenCalledWith('gateways');
    expect(onNavigate).not.toHaveBeenCalled();
    rerender(<SuperadminBillingTransactionsPreviewHarness tab="gateways" onNavigate={onNavigate} onViewChange={onViewChange}/>);
    expect(screen.getByRole('button',{name:'Payment Gateways Config'}).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('gateways')).toBeTruthy();
    expect(screen.getByRole('button',{name:'Export All'})).toHaveProperty('disabled',true);
  });
  it('delegates the invoices compatibility link through the injected navigation port', () => {
    const onNavigate = vi.fn();
    render(<SuperadminBillingTransactionsPreviewHarness tab="invoices" onNavigate={onNavigate}/>);
    const link = screen.getByRole('link',{name:"Open Invoices"});
    expect(link.getAttribute('href')).toBe("/frontend_superadmin/superadmin_billing/billing_invoices");
    fireEvent.click(link);
    expect(onNavigate).toHaveBeenCalledWith("/frontend_superadmin/superadmin_billing/billing_invoices");
  });
  it('delegates the refunds compatibility link through the injected navigation port', () => {
    const onNavigate = vi.fn();
    render(<SuperadminBillingTransactionsPreviewHarness tab="refunds" onNavigate={onNavigate}/>);
    const link = screen.getByRole('link',{name:"Open Refunds Management"});
    expect(link.getAttribute('href')).toBe("/frontend_superadmin/superadmin_billing/billing_refunds");
    fireEvent.click(link);
    expect(onNavigate).toHaveBeenCalledWith("/frontend_superadmin/superadmin_billing/billing_refunds");
  });
});
