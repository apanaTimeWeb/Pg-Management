import type { SuperadminTicketsHelpdeskPreviewRecord } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/contracts/host-stubs';

export interface SuperadminTicketsHelpdeskPreviewDetailProps {
  selectedTicket: SuperadminTicketsHelpdeskPreviewRecord;
  onBack: () => void;
  showSourceThread: boolean;
}
