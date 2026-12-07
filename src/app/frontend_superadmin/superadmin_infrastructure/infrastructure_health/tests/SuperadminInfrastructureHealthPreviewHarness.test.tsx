import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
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
});
