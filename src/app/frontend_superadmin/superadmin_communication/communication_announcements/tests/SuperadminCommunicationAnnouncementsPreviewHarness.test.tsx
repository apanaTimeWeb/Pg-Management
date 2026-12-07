import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminCommunicationAnnouncementsPreviewHarness } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/tests/harness/SuperadminCommunicationAnnouncementsPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_communication/communication_announcements',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('communication/communication_announcements source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminCommunicationAnnouncementsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Communication Center" })).toBeTruthy();
  });
  it('renders the existing templates view from its route parameter', () => {
    route.query = "tab=templates";
    render(<SuperadminCommunicationAnnouncementsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Notification Templates" })).toBeTruthy();
  });
});
