import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminTicketsHelpdeskLegacyStatusBadge } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskLegacyStatusBadge';

describe('SuperadminTicketsHelpdesk local presentation ownership', () => {
  it('preserves the existing legacy status visual mapping', () => {
    const { rerender } = render(<SuperadminTicketsHelpdeskLegacyStatusBadge status="Open" />);
    expect(screen.getByText('OPEN').className).toContain('text-warning');
    rerender(<SuperadminTicketsHelpdeskLegacyStatusBadge status="In Progress" />);
    expect(screen.getByText('IN PROGRESS').className).toContain('text-info');
  });
});
