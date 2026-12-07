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
});
