import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import SuperadminNotFound from '@/app/frontend_superadmin/not-found';
import SuperadminError from '@/app/frontend_superadmin/error';
import SuperadminLoading from '@/app/frontend_superadmin/loading';
import { SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config';

describe('Superadmin role-level recovery surfaces', () => {
  it('returns directly to the canonical dashboard with visible keyboard focus styling', () => {
    render(<SuperadminNotFound />);
    const link = screen.getByRole('link', { name: 'Return to Dashboard' });
    expect(link.getAttribute('href')).toBe(SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.screen);
    expect(link.className).toContain('focus-visible:ring-2');
  });
  it('provides retry without exposing technical diagnostics', () => {
    const reset = vi.fn();
    render(<SuperadminError error={new Error('private technical details')} reset={reset} />);
    expect(screen.queryByText('private technical details')).toBeNull();
    const retry = screen.getByRole('button', { name: 'Try again' });
    expect(retry.className).toContain('focus-visible:ring-2');
    fireEvent.click(retry);
    expect(reset).toHaveBeenCalledTimes(1);
  });
  it('names the loading state without exposing decorative skeleton blocks', () => {
    render(<SuperadminLoading />);
    const status = screen.getByRole('status', { name: 'Loading Superadmin workspace' });
    expect(status.querySelectorAll('[aria-hidden="true"]').length).toBe(2);
  });
});
