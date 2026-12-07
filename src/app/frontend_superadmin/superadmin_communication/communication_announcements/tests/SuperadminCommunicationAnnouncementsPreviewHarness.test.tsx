import { SuperadminCommunicationAnnouncementsMain } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminCommunicationAnnouncementsMain tab="announcements" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"Notification Templates"}));
    expect(onViewChange).toHaveBeenCalledWith("templates");
    expect(screen.queryByRole('heading',{name:"Notification Templates"})).toBeNull();
    rerender(<SuperadminCommunicationAnnouncementsMain tab="templates" onViewChange={onViewChange}/>);
    expect(screen.getByRole('heading',{name:"Notification Templates"})).toBeTruthy();
  });
});
