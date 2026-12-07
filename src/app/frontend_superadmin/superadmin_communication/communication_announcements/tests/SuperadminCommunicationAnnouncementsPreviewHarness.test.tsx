import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminCommunicationAnnouncementsPreviewHarness } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/tests/harness/SuperadminCommunicationAnnouncementsPreviewHarness';
describe('communication/communication_announcements source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminCommunicationAnnouncementsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Communication Center" })).toBeTruthy();
  });
  it('renders the existing templates view from its route parameter', () => {
    render(<SuperadminCommunicationAnnouncementsPreviewHarness tab="templates"/>);
    expect(screen.getByRole('heading', { name: "Notification Templates" })).toBeTruthy();
  });
});
