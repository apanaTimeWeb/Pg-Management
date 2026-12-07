import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import RouteError from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/error';

describe('superadmin_master_data_catalog render error boundary fallback', () => {
  it('shows a user-safe fallback and delegates retry without disclosing the error', () => {
    const reset = vi.fn();
    render(<RouteError error={new Error('internal demonstration diagnostic')} reset={reset}/>);
    expect(screen.getByRole('heading',{name:'Master data management unavailable'})).toBeTruthy();
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.queryByText('internal demonstration diagnostic')).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'Try again'}));
    expect(reset).toHaveBeenCalledTimes(1);
  });
});
