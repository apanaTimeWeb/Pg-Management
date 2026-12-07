import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminBillingTransactionsPreviewHarness } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/tests/harness/SuperadminBillingTransactionsPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_billing/billing_transactions',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('billing/billing_transactions source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminBillingTransactionsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Billing & Payments" })).toBeTruthy();
  });
  it('requests the existing invoice route without a financial mutation', () => {
    render(<SuperadminBillingTransactionsPreviewHarness/>);
    fireEvent.click(screen.getByRole('button', { name: "Invoices" }));
    expect(route.push).toHaveBeenCalledWith("/frontend_superadmin/superadmin_billing/billing_invoices");
  });
});
